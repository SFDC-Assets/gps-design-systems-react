/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
/**
 * @description Backing service for Case record creation. Returns a plain
 *              JSON-serializable map with a consistent error envelope.
 *              Swap with ExternalCaseController in GatewayMixin ROUTES to
 *              route through a Named Credential — zero React or LWC changes.
 */
public with sharing class CaseController {

    /**
     * @description Creates a new Case record and returns its Id and CaseNumber.
     *
     * Governor budget (see ARCHITECTURE.md §10, PERF-5/6/7):
     *   SOQL: 1 — [SELECT CaseNumber FROM Case WHERE Id = :newCase.Id LIMIT 1]
     *             (Database.insert is DML, not SOQL — it does not consume Limits.getQueries())
     *   DML:  1 — Database.insert(newCase, AccessLevel.USER_MODE)
     *   Heap: < 500KB in isolation
     *
     * The post-DML SELECT is intentional and unavoidable: Database.insert does not populate
     * CaseNumber on the in-memory SObject — CaseNumber is a system-assigned autonumber
     * field that only becomes readable after the DML commits. A post-DML SELECT is the
     * only way to retrieve it. Budget exhaustion analysis:
     *   - At 1 SOQL/call (baseline):            limit exhaustion at ~100 concurrent transactions
     *   - At 2 SOQL/call (if a trigger adds 1): limit exhaustion at ~50 concurrent transactions
     * Monitor via CaseControllerGovernorTest.PERF-5. If trigger SOQL inflation is detected,
     * evaluate deferring the CaseNumber lookup to an async operation (Platform Event / Future).
     *
     * @param subject     Required. Subject line for the Case.
     * @param description Optional. Case description body.
     * @param priority    Optional. Case priority (defaults to 'Medium').
     * @return Map with 'id' (String) and 'caseNumber' (String).
     * @throws AuraHandledException JSON envelope with code FIELD_ERROR on validation failure.
     * @throws AuraHandledException JSON envelope with code APEX_ERROR on unexpected exception.
     */
    @AuraEnabled(cacheable=false)
    public static Map<String, Object> createCase(
        String subject,
        String description,
        String priority
    ) {
        validateSubject(subject);

        Case newCase = new Case(
            Subject     = subject,
            Description = description,
            Priority    = String.isBlank(priority) ? 'Medium' : priority,
            Origin      = 'Web'
        );

        try {
            Database.insert(newCase, AccessLevel.USER_MODE);
        } catch (DmlException e) {
            throw new AuraHandledException(buildFieldErrorJson(e));
        } catch (Exception e) {
            // SEC-DATA-1: log internal detail server-side only; never forward to client
            System.debug(LoggingLevel.ERROR, 'CaseController.createCase unexpected: ' + e.getMessage());
            throw new AuraHandledException(buildApexErrorJson());
        }

        Case inserted = [SELECT CaseNumber FROM Case WHERE Id = :newCase.Id WITH USER_MODE LIMIT 1];
        return new Map<String, Object>{
            'id'         => newCase.Id,
            'caseNumber' => inserted.CaseNumber
        };
    }

    private static void validateSubject(String subject) {
        if (String.isBlank(subject)) {
            throw new AuraHandledException(
                JSON.serialize(new Map<String, Object>{
                    'code' => 'FIELD_ERROR',
                    'message' => 'Validation failed',
                    'fieldErrors' => new Map<String, Object>{
                        'Subject' => new List<String>{ 'Subject is required' }
                    }
                })
            );
        }
    }

    @TestVisible
    private static String buildFieldErrorJson(DmlException e) {
        Map<String, Object> fieldErrors = new Map<String, Object>();
        for (Integer i = 0; i < e.getNumDml(); i++) {
            List<String> fieldNames = e.getDmlFieldNames(i);
            if (!fieldNames.isEmpty()) {
                fieldErrors.put(fieldNames[0], new List<String>{ e.getDmlMessage(i) });
            }
        }
        return JSON.serialize(new Map<String, Object>{
            'code' => 'FIELD_ERROR',
            'message' => 'Validation failed',
            'fieldErrors' => fieldErrors
        });
    }

    @TestVisible
    private static String buildApexErrorJson() {
        return JSON.serialize(new Map<String, Object>{
            'code' => 'APEX_ERROR',
            'message' => 'An unexpected error occurred. Please try again.'
        });
    }
}
