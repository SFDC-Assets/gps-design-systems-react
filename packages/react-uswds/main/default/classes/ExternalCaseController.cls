/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Same interface as CaseController — swap in GatewayMixin ROUTES with
 * zero React or LWC changes. Demonstrates Named Credential pattern.
 */
/**
 * @description Backing service for Case creation via an external system (MuleSoft ERP).
 *              Exposes an identical method signature to CaseController so the two
 *              are interchangeable in the GatewayMixin ROUTES map with a single line change.
 *              All callouts go through the MuleSoft_ERP Named Credential — no hardcoded URLs.
 */
public with sharing class ExternalCaseController {

    /**
     * @description Creates a Case record via the MuleSoft ERP Named Credential endpoint.
     *              Output shape is identical to CaseController.createCase().
     * @param subject     Required. Case subject.
     * @param description Optional. Case description.
     * @param priority    Optional. Case priority (defaults to 'Medium').
     * @return Map with 'id' (String) and 'caseNumber' (String).
     * @throws AuraHandledException JSON envelope with FIELD_ERROR on blank subject.
     * @throws AuraHandledException JSON envelope with APEX_ERROR on callout failure.
     */
    @AuraEnabled(cacheable=false)
    public static Map<String, Object> createCase(
        String subject,
        String description,
        String priority
    ) {
        if (String.isBlank(subject)) {
            throw new AuraHandledException(buildFieldErrorJson());
        }

        HttpRequest req = new HttpRequest();
        req.setEndpoint('callout:MuleSoft_ERP/api/v1/cases');
        req.setMethod('POST');
        req.setHeader('Content-Type', 'application/json');
        req.setBody(JSON.serialize(new Map<String, Object>{
            'subject'     => subject,
            'description' => description,
            'priority'    => String.isBlank(priority) ? 'Medium' : priority
        }));

        Http http = new Http();
        HttpResponse res;
        try {
            res = http.send(req);
        } catch (CalloutException e) {
            // SEC-DATA-2: log raw callout detail server-side; never forward to client
            System.debug(LoggingLevel.ERROR, 'ExternalCaseController callout failed: ' + e.getMessage());
            throw new AuraHandledException(buildCalloutErrorJson());
        }

        if (res.getStatusCode() < 200 || res.getStatusCode() >= 300) {
            throw new AuraHandledException(buildServiceErrorJson(res.getStatusCode()));
        }

        Map<String, Object> responseBody = (Map<String, Object>) JSON.deserializeUntyped(res.getBody());
        return new Map<String, Object>{
            'id'         => (String) responseBody.get('id'),
            'caseNumber' => (String) responseBody.get('caseNumber')
        };
    }

    @TestVisible
    private static String buildCalloutErrorJson() {
        return JSON.serialize(new Map<String, Object>{
            'code' => 'APEX_ERROR',
            'message' => 'The external service call failed. Please try again.'
        });
    }

    @TestVisible
    private static String buildServiceErrorJson(Integer statusCode) {
        return JSON.serialize(new Map<String, Object>{
            'code' => 'APEX_ERROR',
            'message' => 'External service error: ' + statusCode
        });
    }

    @TestVisible
    private static String buildFieldErrorJson() {
        return JSON.serialize(new Map<String, Object>{
            'code' => 'FIELD_ERROR',
            'message' => 'Validation failed',
            'fieldErrors' => new Map<String, Object>{
                'Subject' => new List<String>{ 'Subject is required' }
            }
        });
    }
}
