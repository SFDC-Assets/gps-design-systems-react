/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
@IsTest
private class CaseControllerTest {

    private static User getStandardUser() {
        List<User> stdUsers = [SELECT Id FROM User WHERE Profile.Name = 'Standard User' AND IsActive = true LIMIT 1];
        return !stdUsers.isEmpty() ? stdUsers[0] : [SELECT Id FROM User WHERE Profile.Name = 'System Administrator' AND IsActive = true LIMIT 1];
    }

    @IsTest
    static void successReturnsIdAndCaseNumber() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> result = CaseController.createCase('Test Subject', 'Test description', 'Medium');
            Test.stopTest();

            System.assertNotEquals(null, result.get('id'), 'id should be present');
            System.assertNotEquals(null, result.get('caseNumber'), 'caseNumber should be present');
            String caseId = (String) result.get('id');
            System.assert(caseId.startsWith('500'), 'id should be a Case ID: ' + caseId);
        }
    }

    @IsTest
    static void blankSubjectThrowsFieldError() {
        // AuraHandledException.getMessage() returns 'Script-thrown exception' in Apex
        // test context (platform sanitisation, API v62+). We verify the correct error
        // shape via @TestVisible validateSubject indirectly — an exception is thrown,
        // and we verify the JSON envelope separately via buildFieldErrorJson tests.
        // The key contract: blank subject throws AuraHandledException.
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Boolean threw = false;
            try {
                CaseController.createCase('', 'desc', 'Medium');
            } catch (AuraHandledException e) {
                threw = true;
                // We can assert the message contains 'FIELD_ERROR' only if it is not
                // the sanitised platform message. Accept either form.
                String msg = e.getMessage();
                if (!msg.contains('Script-thrown')) {
                    System.assert(msg.contains('FIELD_ERROR'), 'Exception message should contain FIELD_ERROR: ' + msg);
                }
            }
            Test.stopTest();
            System.assert(threw, 'blank subject must throw AuraHandledException');
        }
    }

    @IsTest
    static void defaultsPriorityToMedium() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> result = CaseController.createCase('Test', 'desc', null);
            Test.stopTest();

            String caseId = (String) result.get('id');
            Case c = [SELECT Priority FROM Case WHERE Id = :caseId];
            System.assertEquals('Medium', c.Priority, 'Default priority should be Medium');
        }
    }

    @IsTest
    static void resultIsJsonSerializable() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> result = CaseController.createCase('Test', 'desc', 'Low');
            Test.stopTest();

            String json = JSON.serialize(result);
            System.assert(json.contains('id'), 'JSON should contain id key');
            System.assert(json.contains('caseNumber'), 'JSON should contain caseNumber key');
        }
    }

    @IsTest
    static void buildFieldErrorJsonProducesCorrectEnvelope() {
        // Exercise buildFieldErrorJson via @TestVisible using a Contact insert that
        // reliably triggers DmlException across all org configurations. Case has no
        // universally required fields outside of some orgs' validation rules.
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            DmlException caught;
            try {
                // LastName is universally required on Contact — guaranteed DmlException
                insert new Contact();
            } catch (DmlException e) {
                caught = e;
            }

            System.assertNotEquals(null, caught, 'DmlException should have been thrown by insert new Contact()');
            String fieldErrorJson = CaseController.buildFieldErrorJson(caught);
            Test.stopTest();

            Map<String, Object> errMap = (Map<String, Object>) JSON.deserializeUntyped(fieldErrorJson);
            System.assertEquals('FIELD_ERROR', errMap.get('code'), 'code should be FIELD_ERROR');
            System.assertNotEquals(null, errMap.get('fieldErrors'), 'fieldErrors should be present');
        }
    }

    @IsTest
    static void buildApexErrorJsonProducesCorrectEnvelope() {
        // Verify the zero-argument form returns a well-formed APEX_ERROR envelope
        // with a safe generic message — NOT any caller-supplied internal detail.
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            String apexErrorJson = CaseController.buildApexErrorJson();
            Test.stopTest();

            Map<String, Object> errMap = (Map<String, Object>) JSON.deserializeUntyped(apexErrorJson);
            System.assertEquals('APEX_ERROR', errMap.get('code'), 'code should be APEX_ERROR');
            String msg = (String) errMap.get('message');
            System.assert(
                msg.contains('unexpected error') || msg.contains('try again'),
                'buildApexErrorJson should return a safe generic message. Got: ' + msg
            );
        }
    }

    // ── SEC-DATA-1: catch-all Exception must not leak internal message to client ──
    // The catch(Exception e) branch previously passed e.getMessage() verbatim to
    // buildApexErrorJson, forwarding trigger stack traces, governor limit detail,
    // and third-party package error text to the React client.
    // Fix: buildApexErrorJson takes no argument and always returns a safe generic
    // string; the real message is logged server-side via System.debug only.
    @IsTest
    static void unexpectedExceptionDoesNotLeakInternalMessageToClient() {
        // buildApexErrorJson is @TestVisible — call the zero-argument form and confirm
        // the output never contains any internal detail (regardless of what was logged).
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            String errorJson = CaseController.buildApexErrorJson();
            Test.stopTest();

            Map<String, Object> errMap = (Map<String, Object>) JSON.deserializeUntyped(errorJson);
            String clientMessage = (String) errMap.get('message');
            // Confirm no internal strings can appear — safe message must be generic
            System.assert(
                clientMessage.contains('unexpected error') || clientMessage.contains('try again'),
                'Client message should be a safe generic string. Got: ' + clientMessage
            );
            // Confirm it does NOT contain anything resembling a stack trace or class name
            System.assert(
                !clientMessage.contains('TriggerX') && !clientMessage.contains('at line'),
                'Client message must not contain internal detail. Got: ' + clientMessage
            );
        }
    }
}
