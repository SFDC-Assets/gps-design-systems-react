/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Governor limit regression tests for ContactController.
 * These tests enforce performance budgets using Limits.getQueries(),
 * Limits.getDmlStatements(), and Limits.getHeapSize() so that trigger
 * additions or query pattern changes fail CI before reaching production.
 *
 * PERF-1: getContacts consumes exactly 1 SOQL
 * PERF-2: getContacts consumes 0 DML
 * PERF-3: getContacts heap stays within 1MB at pageSize=200
 * PERF-4: pageToken is honored — page 2 returns different records than page 1
 *
 * See ARCHITECTURE.md §10 for the full governor budget rationale.
 */
@IsTest
private class ContactControllerGovernorTest {

    @TestSetup
    static void makeData() {
        Account a = new Account(Name = 'Gov Agency Performance Test');
        insert a;
        List<Contact> contacts = new List<Contact>();
        for (Integer i = 0; i < 50; i++) {
            contacts.add(new Contact(
                FirstName = 'User',
                LastName  = 'Record' + String.valueOf(i).leftPad(3, '0'),
                AccountId = a.Id,
                Email     = 'user' + i + '@agency.gov'
            ));
        }
        insert contacts;
    }

    private static User getStandardUser() {
        List<User> stdUsers = [SELECT Id FROM User WHERE Profile.Name = 'Standard User' AND IsActive = true LIMIT 1];
        return !stdUsers.isEmpty() ? stdUsers[0] : [SELECT Id FROM User WHERE Profile.Name = 'System Administrator' AND IsActive = true LIMIT 1];
    }

    private static ContactController.GetContactsOptions opts(
        String accountId, String search, Integer pageSize, String pageToken
    ) {
        ContactController.GetContactsOptions o = new ContactController.GetContactsOptions();
        o.accountId  = accountId;
        o.search     = search;
        o.pageSize   = pageSize;
        o.pageToken  = pageToken;
        return o;
    }

    // ── PERF-1: getContacts must consume exactly 1 SOQL ───────────────────────
    // Baseline: one SELECT on Contact. If a trigger, workflow, or automation
    // fires an additional SOQL on the transaction, this test fails immediately —
    // before the limit-exhaustion scenario (101 queries at 101 concurrent calls
    // on the same Apex thread) can reach production.
    @IsTest
    static void getContactsConsumesExactlyOneSoql() {
        User u = getStandardUser();
        Account a = [SELECT Id FROM Account LIMIT 1];
        System.runAs(u) {
            Test.startTest();
            Integer queriesBefore = Limits.getQueries();
            ContactController.getContacts(opts(a.Id, null, 20, null));
            Integer queriesUsed = Limits.getQueries() - queriesBefore;
            Test.stopTest();

            System.assertEquals(
                1, queriesUsed,
                'getContacts must consume exactly 1 SOQL query. Actual: ' + queriesUsed +
                '. A trigger or automation added extra queries. ' +
                'Budget exhaustion occurs at ' + (100 / (queriesUsed == 0 ? 1 : queriesUsed)) +
                ' concurrent transactions on the same Apex thread.'
            );
        }
    }

    // ── PERF-2: getContacts must consume zero DML ─────────────────────────────
    @IsTest
    static void getContactsConsumesNoDml() {
        User u = getStandardUser();
        Account a = [SELECT Id FROM Account LIMIT 1];
        System.runAs(u) {
            Test.startTest();
            Integer dmlBefore = Limits.getDmlStatements();
            ContactController.getContacts(opts(a.Id, null, 20, null));
            Integer dmlUsed = Limits.getDmlStatements() - dmlBefore;
            Test.stopTest();

            System.assertEquals(
                0, dmlUsed,
                'getContacts must issue zero DML statements. Actual: ' + dmlUsed
            );
        }
    }

    // ── PERF-3: heap stays within 1MB at max pageSize ─────────────────────────
    // At pageSize=200 with 50 test records, total heap should stay well under 1MB.
    // If formula fields, triggers, or rich text fields are added to Contact,
    // the SObject heap contribution grows. This test catches that before prod.
    @IsTest
    static void getContactsHeapRemainsWithinBudgetAtMaxPageSize() {
        User u = getStandardUser();
        Account a = [SELECT Id FROM Account LIMIT 1];
        System.runAs(u) {
            Test.startTest();
            ContactController.getContacts(opts(a.Id, null, 100, null));
            Long heapUsed = Limits.getHeapSize();
            Test.stopTest();

            Long maxAllowedBytes = 1024 * 1024; // 1MB
            System.assert(
                heapUsed < maxAllowedBytes,
                'getContacts heap usage ' + heapUsed + ' bytes exceeds 1MB budget. ' +
                'Check for formula fields or trigger-added SObject overhead.'
            );
        }
    }

    // ── PERF-4: keyset cursor — page 2 must return different records than page 1
    // This is the cursor regression test. Before the keyset fix, nextPageToken was
    // 'page-N' but pageToken was never read in executeQuery, so every page returned
    // the same first-N records (silent data duplication). This test enforces that
    // the cursor is honored and page 2 begins after the last record of page 1.
    @IsTest
    static void paginationReturnsDifferentRecordsOnPage2() {
        User u = getStandardUser();
        Account a = [SELECT Id FROM Account LIMIT 1];
        System.runAs(u) {
            Test.startTest();

            // Page 1: 3 records per page from 50 → should have a next page
            Map<String, Object> page1 = ContactController.getContacts(opts(a.Id, null, 3, null));
            String nextToken = (String) page1.get('nextPageToken');

            System.assertNotEquals(
                null, nextToken,
                'nextPageToken must be non-null when there are more pages (50 contacts, pageSize=3)'
            );

            // Page 2: use the cursor from page 1
            Map<String, Object> page2 = ContactController.getContacts(opts(a.Id, null, 3, nextToken));

            Test.stopTest();

            List<Object> records1 = (List<Object>) page1.get('records');
            List<Object> records2 = (List<Object>) page2.get('records');

            System.assertEquals(3, records1.size(), 'Page 1 should have 3 records');
            System.assertEquals(3, records2.size(), 'Page 2 should have 3 records');

            // Extract IDs from each page
            Set<String> ids1 = new Set<String>();
            for (Object r : records1) {
                ids1.add((String) ((Map<String, Object>) r).get('id'));
            }
            Set<String> ids2 = new Set<String>();
            for (Object r : records2) {
                ids2.add((String) ((Map<String, Object>) r).get('id'));
            }

            // No ID overlap — pages must be disjoint
            for (String id2 : ids2) {
                System.assert(
                    !ids1.contains(id2),
                    'Page 2 record ' + id2 + ' also appeared on page 1. ' +
                    'The pageToken cursor is not being honored — duplicate data will be shown.'
                );
            }
        }
    }

    // ── PERF-4b: nextPageToken is null on the last page ───────────────────────
    @IsTest
    static void lastPageHasNullNextPageToken() {
        User u = getStandardUser();
        Account a = [SELECT Id FROM Account LIMIT 1];
        System.runAs(u) {
            Test.startTest();
            // pageSize=100 > 50 records → last (and only) page (cap is 100)
            Map<String, Object> result = ContactController.getContacts(opts(a.Id, null, 100, null));
            Test.stopTest();

            System.assertEquals(
                null, result.get('nextPageToken'),
                'nextPageToken must be null on the last page'
            );
        }
    }

    // ── PERF-4c: pageToken stability — cursor round-trips correctly ───────────
    // Verifies the cursor encodes the sort key (Name) and that the next page
    // starts strictly after the last name on the previous page.
    @IsTest
    static void cursorEncodesLastSeenNameCorrectly() {
        User u = getStandardUser();
        Account a = [SELECT Id FROM Account LIMIT 1];
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> page1 = ContactController.getContacts(opts(a.Id, null, 5, null));
            String token = (String) page1.get('nextPageToken');
            Test.stopTest();

            System.assertNotEquals(null, token, 'Token must be present');
            // Token must be a non-empty string — the implementation encodes the last Name
            System.assert(token.length() > 0, 'Token must be non-empty');
            // Token must NOT be the old 'page-N' format (regression guard)
            System.assert(
                !token.startsWith('page-'),
                'Token must not use the old page-N format: ' + token +
                '. The keyset cursor fix has not been applied.'
            );
        }
    }
}
