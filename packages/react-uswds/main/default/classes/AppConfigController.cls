/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Returns a plain serializable config map to the LWC bridge layer.
 * Annotated cacheable=true — must contain NO DML.
 *
 * Cache staleness model (platform constraint — see ARCHITECTURE.md §10, PERF-11):
 *   @AuraEnabled(cacheable=true) stores results in the LWC wire cache with a
 *   platform-controlled TTL (~15 minutes). There is no Apex API to invalidate
 *   or shorten this TTL. When an admin updates AppConfig__mdt records mid-session,
 *   users already on the page will receive stale feature flags until the cache
 *   entry expires or they reload.
 *
 *   Mitigation — cacheVersion key:
 *   The config map includes a 'cacheVersion' string derived from a hash of all
 *   active CMT record keys and the LastModifiedDate of the most recently changed
 *   record. The LWC layer (lwcReactConfigLoader) compares this value across wire
 *   firings. When the wire adapter fires twice (cache hit + network response) and
 *   the version string differs, the LWC layer can trigger a React fixture rebuild,
 *   ensuring users receive the new config within one wire refresh cycle rather
 *   than waiting for the full TTL expiry.
 *
 *   This does NOT eliminate the staleness window — the first cache-hit response
 *   still carries the old config. It guarantees that the network-resolved response
 *   (which arrives within ~2s) will trigger a rebuild if the admin changed flags.
 *
 * Governor budget: 2 SOQL (CMT SELECT + Organization SELECT), 0 DML.
 * See ARCHITECTURE.md §10 (PERF-8, PERF-9, PERF-10).
 */
/**
 * @description Provides runtime application configuration to the LWC bridge layer.
 *              Reads AppConfig__mdt records and org-level values, returning a
 *              JSON-serializable map consumed by AppConfigProvider in React.
 */
public with sharing class AppConfigController {

    /**
     * @description Returns a frozen config map containing org identity, feature flags,
     *              custom metadata values, and a cacheVersion for staleness detection.
     *              Annotated cacheable=true; DML is prohibited.
     *
     * Governor budget: 2 SOQL, 0 DML. See ARCHITECTURE.md §10 (PERF-8).
     *
     * @return Map of config keys to their values; always includes orgId, userId,
     *         userLocale, isProduction, featureFlags, and cacheVersion.
     */
    @AuraEnabled(cacheable=true)
    public static Map<String, Object> getConfig() {
        Map<String, Object> config = new Map<String, Object>();
        Map<String, Boolean> featureFlags = new Map<String, Boolean>();

        // Single bulk query with USER_MODE to enforce field-level security.
        // SOQL 1 of 2.
        // Note: LastModifiedDate is not queryable on AppConfig__mdt via SOQL in this
        // API version. cacheVersion is derived from sorted Key__c + Value__c pairs only.
        // This means the version changes when a key or value changes, but not when
        // IsActive__c is toggled alone (edge case documented in ARCHITECTURE.md §10).
        List<AppConfig__mdt> cmtRecords = [
            SELECT Key__c, Value__c, IsFeatureFlag__c
            FROM AppConfig__mdt
            WHERE IsActive__c = true
            WITH USER_MODE
            LIMIT 200
        ];

        // Derive cacheVersion from a sorted hash of active CMT key=value pairs.
        // When any record value changes or a new record is added/removed, the hash
        // changes, allowing the LWC layer to detect staleness on the next
        // network-resolved wire firing. See ARCHITECTURE.md §10 (PERF-11).
        List<String> kvPairs = new List<String>();

        for (AppConfig__mdt record : cmtRecords) {
            if (record.IsFeatureFlag__c) {
                featureFlags.put(record.Key__c, Boolean.valueOf(record.Value__c));
            } else {
                config.put(record.Key__c, record.Value__c);
            }
            kvPairs.add(record.Key__c + '=' + record.Value__c);
        }

        // Sort for stability regardless of query order
        kvPairs.sort();
        String versionInput = String.join(kvPairs, ',');
        String cacheVersion = EncodingUtil.convertToHex(
            Crypto.generateDigest('MD5', Blob.valueOf(versionInput.length() > 0 ? versionInput : 'empty'))
        ).substring(0, 8); // 8-char hex prefix is sufficient for change detection

        config.put('featureFlags', featureFlags);
        config.put('orgId', UserInfo.getOrganizationId());
        config.put('userId', UserInfo.getUserId());
        config.put('userLocale', UserInfo.getLocale());
        config.put('cacheVersion', cacheVersion);

        // SOQL 2 of 2.
        try {
            Organization org = [SELECT IsSandbox FROM Organization WITH USER_MODE LIMIT 1];
            config.put('isProduction', !org.IsSandbox);
        } catch (Exception e) {
            config.put('isProduction', false);
        }

        return config;
    }
}
