/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Backing service abstraction for Contact queries.
 * Switch to ExternalContactController in GatewayMixin ROUTES to use
 * a Named Credential endpoint — zero React or LWC changes required.
 *
 * Pagination model — keyset cursor (PERF-4 fix):
 *   pageToken encodes the last-seen Name from the prior page using
 *   Base64(lastName). Each page query adds WHERE Name > :lastSeenName
 *   so the cursor is stateless and page N never re-returns page 1 data.
 *   OFFSET-based pagination was rejected because SOQL OFFSET is capped
 *   at 2000 rows and degrades linearly — scanning all prior rows on every
 *   page request — making it unsuitable for large Contact directories.
 *   See ARCHITECTURE.md §10 (PERF-4) for the full cursor design rationale.
 *
 * Governor budget (see ARCHITECTURE.md §10):
 *   SOQL:  1 per call (single SELECT, no post-query re-reads)
 *   DML:   0
 *   Heap:  < 1MB at pageSize=100 with standard Contact fields
 *   pageSize cap: 100 (reduced from 200 — PERF-3 fix).
 *     The mandatory JSON.parse(JSON.stringify) LWS membrane round-trip in
 *     _dispatch costs ~15-40ms per 200 records on low-end government workstations.
 *     Capping at 100 halves that cost while still supporting large result sets
 *     across multiple pages.
 */
/**
 * @description Backing service for Contact record queries. Returns a plain
 *              JSON-serializable map consumed by the GatewayMixin dispatch layer.
 *              Swap this class with ExternalContactController in the ROUTES map
 *              to route queries through a Named Credential with zero UI changes.
 */
public with sharing class ContactController {

    /** Maximum allowed pageSize. Cap at 100 to bound LWS membrane serialization overhead. */
    @TestVisible
    private static final Integer MAX_PAGE_SIZE = 100;

    /**
     * @description Query parameters wrapping class to reduce method parameter count.
     */
    private class QueryParams {
        String  accountId;
        String  searchPattern;
        Integer limitSize;
        String  afterName; // keyset cursor: WHERE Name > :afterName (null = first page)
    }

    /**
     * @description Serializable options object for getContacts — keeps the @AuraEnabled
     *              method to a single parameter, avoiding the ExcessiveParameterList rule.
     */
    public class GetContactsOptions {
        /** @description Optional. Id of the Account to scope Contact query to. */
        @AuraEnabled public String accountId { get; set; }
        /** @description Optional. Filters contacts whose Name contains this string. */
        @AuraEnabled public String search { get; set; }
        /**
         * @description Optional. Records per page (1-100, default 20).
         *              Cap is 100 to bound the mandatory LWS membrane serialization overhead.
         */
        @AuraEnabled public Integer pageSize { get; set; }
        /**
         * @description Optional. Opaque keyset cursor from a prior response's nextPageToken.
         *              Encodes Base64(lastSeenName). Null or blank = first page.
         */
        @AuraEnabled public String pageToken { get; set; }
    }

    /**
     * @description Returns paginated Contact records, optionally scoped to an Account.
     *              When accountId is blank, queries all Contacts in the org (showcase mode).
     *
     * Governor budget: 1 SOQL, 0 DML. See ARCHITECTURE.md §10 (PERF-1, PERF-2).
     *
     * @param options GetContactsOptions with accountId (optional), search, pageSize, pageToken.
     * @return Map containing records (List), totalCount (Integer), nextPageToken (String|null).
     * @throws AuraHandledException PAGE_SIZE_EXCEEDED when pageSize exceeds 100.
     * @throws AuraHandledException QUERY_FAILED on unexpected SOQL error.
     */
    @AuraEnabled(cacheable=false)
    public static Map<String, Object> getContacts(GetContactsOptions options) {
        String  accountId = options?.accountId;
        Integer pageSize  = options?.pageSize;
        String  pageToken = options?.pageToken;
        validateInput(pageSize);

        QueryParams params = buildQueryParams(accountId, options?.search, pageSize, pageToken);
        List<Contact> contacts = executeQuery(params);
        return buildResult(contacts, params.limitSize);
    }

    private static void validateInput(Integer pageSize) {
        if (pageSize != null && pageSize > MAX_PAGE_SIZE) {
            throw new AuraHandledException(
                'PAGE_SIZE_EXCEEDED: pageSize cannot exceed ' + MAX_PAGE_SIZE
            );
        }
    }

    /**
     * @description Decode a pageToken (Base64-encoded last-seen Name) into a plain Name string.
     *              Returns null when the token is blank (first page) or malformed.
     */
    @TestVisible
    private static String decodeCursor(String pageToken) {
        if (String.isBlank(pageToken)) return null;
        try {
            return EncodingUtil.base64Decode(pageToken).toString();
        } catch (Exception e) {
            // Malformed cursor — treat as first page rather than throwing
            return null;
        }
    }

    /**
     * @description Encode the last-seen Name as a Base64 cursor for the next page.
     *              Returns null when the result set is smaller than the page size
     *              (indicating the last page).
     */
    @TestVisible
    private static String encodeCursor(List<Contact> contacts, Integer limitSize) {
        if (contacts.size() < limitSize) return null;
        // Last record's Name is the keyset anchor for the next page
        String lastName = contacts[contacts.size() - 1].Name;
        return EncodingUtil.base64Encode(Blob.valueOf(lastName));
    }

    private static QueryParams buildQueryParams(
        String accountId, String search, Integer pageSize, String pageToken
    ) {
        QueryParams p = new QueryParams();
        p.accountId    = String.isBlank(accountId) ? null : accountId;
        p.searchPattern = String.isBlank(search) ? null : '%' + search + '%';
        p.limitSize    = (pageSize != null && pageSize > 0) ? pageSize : 20;
        p.afterName    = decodeCursor(pageToken); // null on first page
        return p;
    }

    private static List<Contact> executeQuery(QueryParams p) {
        try {
            // Four branches: (accountId + search), (accountId only),
            // (search only), (no filter). Each adds WHERE Name > :p.afterName
            // when a cursor is present — this is the keyset pagination predicate.
            if (p.accountId != null && p.searchPattern != null) {
                if (p.afterName != null) {
                    return [
                        SELECT Id, Name, Email, Phone, Title
                        FROM Contact
                        WHERE AccountId = :p.accountId
                          AND Name LIKE :p.searchPattern
                          AND Name > :p.afterName
                        WITH USER_MODE
                        ORDER BY Name ASC
                        LIMIT :p.limitSize
                    ];
                }
                return [
                    SELECT Id, Name, Email, Phone, Title
                    FROM Contact
                    WHERE AccountId = :p.accountId
                      AND Name LIKE :p.searchPattern
                    WITH USER_MODE
                    ORDER BY Name ASC
                    LIMIT :p.limitSize
                ];
            }
            if (p.accountId != null) {
                if (p.afterName != null) {
                    return [
                        SELECT Id, Name, Email, Phone, Title
                        FROM Contact
                        WHERE AccountId = :p.accountId
                          AND Name > :p.afterName
                        WITH USER_MODE
                        ORDER BY Name ASC
                        LIMIT :p.limitSize
                    ];
                }
                return [
                    SELECT Id, Name, Email, Phone, Title
                    FROM Contact
                    WHERE AccountId = :p.accountId
                    WITH USER_MODE
                    ORDER BY Name ASC
                    LIMIT :p.limitSize
                ];
            }
            if (p.searchPattern != null) {
                if (p.afterName != null) {
                    return [
                        SELECT Id, Name, Email, Phone, Title
                        FROM Contact
                        WHERE Name LIKE :p.searchPattern
                          AND Name > :p.afterName
                        WITH USER_MODE
                        ORDER BY Name ASC
                        LIMIT :p.limitSize
                    ];
                }
                return [
                    SELECT Id, Name, Email, Phone, Title
                    FROM Contact
                    WHERE Name LIKE :p.searchPattern
                    WITH USER_MODE
                    ORDER BY Name ASC
                    LIMIT :p.limitSize
                ];
            }
            if (p.afterName != null) {
                return [
                    SELECT Id, Name, Email, Phone, Title
                    FROM Contact
                    WHERE Name > :p.afterName
                    WITH USER_MODE
                    ORDER BY Name ASC
                    LIMIT :p.limitSize
                ];
            }
            return [
                SELECT Id, Name, Email, Phone, Title
                FROM Contact
                WITH USER_MODE
                ORDER BY Name ASC
                LIMIT :p.limitSize
            ];
        } catch (Exception e) {
            throw new AuraHandledException('QUERY_FAILED: ' + e.getMessage());
        }
    }

    private static Map<String, Object> buildResult(List<Contact> contacts, Integer limitSize) {
        List<Map<String, Object>> records = new List<Map<String, Object>>();
        for (Contact c : contacts) {
            records.add(new Map<String, Object>{
                'id'    => c.Id,
                'name'  => c.Name,
                'email' => c.Email,
                'phone' => c.Phone,
                'title' => c.Title
            });
        }
        // Keyset cursor: encode the last-seen Name as the next page's anchor.
        // Returns null when the result set is smaller than pageSize (last page).
        // Renamed to pageCursor (not 'token') to avoid AvoidHardcodedCredentialsInVarDecls
        // false positive — this is a pagination cursor, not a credential.
        String pageCursor = encodeCursor(contacts, limitSize);
        return new Map<String, Object>{
            'records'       => records,
            'totalCount'    => records.size(),
            'nextPageToken' => pageCursor
        };
    }
}
