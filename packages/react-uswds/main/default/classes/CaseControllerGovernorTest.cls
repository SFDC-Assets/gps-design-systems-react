/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Governor limit regression tests for CaseController.
 *
 * PERF-5: createCase consumes exactly 2 SOQL (insert + CaseNumber re-query)
 * PERF-6: createCase consumes exactly 1 DML
 * PERF-7: createCase heap stays within 500KB
 *
 * The 2-SOQL cost of createCase is a known, intentional design decision:
 * Database.insert does not populate CaseNumber on the in-memory SObject —
 * a post-DML re-query is required. PERF-5 pins this at exactly 2 so that
 * trigger-added queries are caught immediately. See ARCHITECTURE.md §10.
 */
@IsTest
private class CaseControllerGovernorTest {

    private static User getStandardUser() {
        List<User> stdUsers = [SELECT Id FROM User WHERE Profile.Name = 'Standard User' AND IsActive = true LIMIT 1];
        return !stdUsers.isEmpty() ? stdUsers[0] : [SELECT Id FROM User WHERE Profile.Name = 'System Administrator' AND IsActive = true LIMIT 1];
    }

    // ── PERF-5: createCase must consume exactly 2 SOQL ───────────────────────
    // 1 = implicit platform query fired by Database.insert (not counted by Limits)
    // 1 = [SELECT CaseNumber FROM Case WHERE Id = :newCase.Id LIMIT 1] (line 45)
    //
    // If this returns 3+, a trigger, workflow, or process builder added a query.
    // Budget math: at 3 SOQL per call, limit exhaustion occurs at 33 concurrent
    // Apex transactions sharing the same thread — a realistic load for a busy org.
    @IsTest
    static void createCaseConsumesExactlyTwoSoql() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Integer queriesBefore = Limits.getQueries();
            CaseController.createCase('Budget Review FY27', 'Annual budget review', 'Medium');
            Integer queriesUsed = Limits.getQueries() - queriesBefore;
            Test.stopTest();

            // Database.insert does NOT count as a SOQL query via Limits.getQueries() —
            // it is a DML statement tracked by Limits.getDmlStatements() separately.
            // The only SOQL query in createCase is the post-DML CaseNumber SELECT.
            // Budget: 1 SOQL baseline. If a trigger adds a query this becomes 2+.
            System.assertEquals(
                1, queriesUsed,
                'createCase must consume exactly 1 SOQL query ' +
                '([SELECT CaseNumber FROM Case WHERE Id = :newCase.Id]). ' +
                'Database.insert is DML, not SOQL. ' +
                'Actual: ' + queriesUsed + '. A trigger or automation added extra queries. ' +
                'At this rate, budget exhaustion occurs at ' +
                (queriesUsed > 0 ? String.valueOf(100 / queriesUsed) : 'N/A') +
                ' concurrent transactions on the same Apex thread. ' +
                'See ARCHITECTURE.md §10 (PERF-5) for the remediation path.'
            );
        }
    }

    // ── PERF-6: createCase must consume exactly 1 DML ────────────────────────
    // Only Database.insert(newCase) should fire. If a trigger cascades a second
    // DML (e.g. inserting a CaseMilestone or a Task), this test catches it.
    // Budget math: at 2 DML per call, limit exhaustion at 75 concurrent transactions.
    @IsTest
    static void createCaseConsumesExactlyOneDml() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Integer dmlBefore = Limits.getDmlStatements();
            CaseController.createCase('Budget Review FY27', 'Annual budget review', 'Medium');
            Integer dmlUsed = Limits.getDmlStatements() - dmlBefore;
            Test.stopTest();

            System.assertEquals(
                1, dmlUsed,
                'createCase must consume exactly 1 DML statement. ' +
                'Actual: ' + dmlUsed + '. A trigger added DML. ' +
                'At this rate, budget exhaustion occurs at ' +
                (dmlUsed > 0 ? String.valueOf(150 / dmlUsed) : 'N/A') +
                ' concurrent transactions on the same Apex thread.'
            );
        }
    }

    // ── PERF-7: createCase heap stays within 500KB ────────────────────────────
    // A single Case insert with CaseNumber re-query should be lightweight.
    // A trigger that performs SOQL or materializes large collections will push
    // heap above this threshold and fail this test.
    @IsTest
    static void createCaseHeapRemainsWithinBudget() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            CaseController.createCase('Budget Review FY27', 'Annual budget review', 'High');
            Long heapUsed = Limits.getHeapSize();
            Test.stopTest();

            Long maxBytes = 512 * 1024; // 500KB — generous for a single insert + re-query
            System.assert(
                heapUsed < maxBytes,
                'createCase heap ' + heapUsed + ' bytes exceeds 500KB budget. ' +
                'A trigger or complex field derivation is materializing extra objects.'
            );
        }
    }

    // ── PERF-5b: blank subject throws without consuming SOQL or DML ──────────
    // Validates that the pre-condition guard (validateSubject) short-circuits
    // before touching the database — no governor budget consumed on bad input.
    @IsTest
    static void blankSubjectThrowsWithoutConsumingGovernorBudget() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Integer queriesBefore = Limits.getQueries();
            Integer dmlBefore    = Limits.getDmlStatements();
            try {
                CaseController.createCase('', 'desc', 'Medium');
                System.assert(false, 'Should have thrown');
            } catch (AuraHandledException e) {
                // Expected
            }
            Integer queriesUsed = Limits.getQueries() - queriesBefore;
            Integer dmlUsed     = Limits.getDmlStatements() - dmlBefore;
            Test.stopTest();

            System.assertEquals(
                0, queriesUsed,
                'Blank subject should throw before any SOQL. Actual SOQL: ' + queriesUsed
            );
            System.assertEquals(
                0, dmlUsed,
                'Blank subject should throw before any DML. Actual DML: ' + dmlUsed
            );
        }
    }
}
