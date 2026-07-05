/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Governor limit regression tests for AppConfigController.
 *
 * PERF-8:  getConfig consumes exactly 2 SOQL (CMT query + Organization query)
 * PERF-9:  getConfig serialized result stays within 50KB
 * PERF-10: getConfig has no side effects — zero DML across multiple calls
 * PERF-11: cacheVersion key is present so consumers can detect staleness
 *
 * Cache staleness constraint (platform limit, not a bug):
 *   @AuraEnabled(cacheable=true) results are stored in the LWC wire cache with
 *   a platform-controlled TTL (typically ~15 minutes). There is no Apex API to
 *   invalidate or shorten this TTL. When an admin updates AppConfig__mdt records,
 *   users mid-session will see stale feature flags until their cache entry expires
 *   or they reload the page. This is a known platform constraint, not a remediable
 *   bug. The cacheVersion key mitigates it by allowing the LWC layer to detect
 *   when a config version bump has occurred (React re-mount on version change).
 *   See ARCHITECTURE.md §10 for the full cache staleness analysis.
 */
@IsTest
private class AppConfigControllerGovernorTest {

    private static User getStandardUser() {
        List<User> stdUsers = [SELECT Id FROM User WHERE Profile.Name = 'Standard User' AND IsActive = true LIMIT 1];
        return !stdUsers.isEmpty() ? stdUsers[0] : [SELECT Id FROM User WHERE Profile.Name = 'System Administrator' AND IsActive = true LIMIT 1];
    }

    // ── PERF-8: getConfig must consume exactly 2 SOQL ────────────────────────
    // Query 1: AppConfig__mdt SELECT (line 26-35 of AppConfigController)
    // Query 2: Organization SELECT (line 39-43 of AppConfigController)
    //
    // These 2 SOQL fire on every cache miss. If a trigger or automation adds a
    // third query to this path (unlikely given cacheable=true, but possible on
    // the first uncached call), this test catches it immediately.
    @IsTest
    static void getConfigConsumesExactlyTwoSoql() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Integer queriesBefore = Limits.getQueries();
            AppConfigController.getConfig();
            Integer queriesUsed = Limits.getQueries() - queriesBefore;
            Test.stopTest();

            System.assertEquals(
                2, queriesUsed,
                'getConfig must consume exactly 2 SOQL queries ' +
                '(AppConfig__mdt SELECT + Organization SELECT). ' +
                'Actual: ' + queriesUsed
            );
        }
    }

    // ── PERF-9: serialized result stays within 50KB ───────────────────────────
    // Config is metadata, not records. If the Value__c fields contain large JSON
    // blobs or base-64 assets, serialized size can blow past the acceptable threshold
    // for a config response. This test catches accidental data bloat in CMT records.
    @IsTest
    static void getConfigSerializedResultWithinSizeLimit() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> config = AppConfigController.getConfig();
            String serialized = JSON.serialize(config);
            Long heapUsed = Limits.getHeapSize();
            Test.stopTest();

            Integer maxSerializedBytes = 51200; // 50KB
            System.assert(
                serialized.length() < maxSerializedBytes,
                'getConfig serialized result ' + serialized.length() +
                ' chars exceeds 50KB budget. ' +
                'AppConfig__mdt records contain oversized Value__c data.'
            );
            Long maxHeapBytes = 1024 * 1024; // 1MB
            System.assert(
                heapUsed < maxHeapBytes,
                'getConfig heap ' + heapUsed + ' bytes exceeds 1MB budget.'
            );
        }
    }

    // ── PERF-10: getConfig has zero DML across multiple calls ─────────────────
    // cacheable=true requires that the method is side-effect-free. Any DML inside
    // a cacheable method is a Salesforce platform violation and will cause the
    // wire adapter to throw at runtime. This test catches accidental DML additions.
    @IsTest
    static void getConfigHasNoSideEffects() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Integer dmlBefore = Limits.getDmlStatements();
            AppConfigController.getConfig();
            AppConfigController.getConfig(); // call twice: simulates cache miss + hit path
            Integer dmlUsed = Limits.getDmlStatements() - dmlBefore;
            Test.stopTest();

            System.assertEquals(
                0, dmlUsed,
                'getConfig must issue zero DML statements across multiple calls. ' +
                'cacheable=true requires zero side effects. Actual DML: ' + dmlUsed
            );
        }
    }

    // ── PERF-11: cacheVersion key is present for client-side staleness detection
    // When an admin updates AppConfig__mdt mid-session, the wire cache serves the
    // old config for up to ~15 minutes. The cacheVersion key allows the LWC layer
    // to compare versions and trigger a React fixture rebuild when the version
    // changes (on the next cache miss). Without this key, stale feature flags
    // silently persist with no user-visible signal.
    @IsTest
    static void getConfigIncludesCacheVersionKey() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> config = AppConfigController.getConfig();
            Test.stopTest();

            System.assertNotEquals(
                null, config.get('cacheVersion'),
                'getConfig must include a cacheVersion key so the LWC layer can detect ' +
                'AppConfig__mdt changes and rebuild the React fixture on the next cache miss. ' +
                'Without this, stale feature flags persist for up to ~15 minutes after an ' +
                'admin change. See ARCHITECTURE.md §10 (PERF-11) for the full staleness model.'
            );
            // cacheVersion must be a non-empty string
            String version = (String) config.get('cacheVersion');
            System.assert(
                String.isNotBlank(version),
                'cacheVersion must be a non-blank string. Actual: ' + version
            );
        }
    }
}
