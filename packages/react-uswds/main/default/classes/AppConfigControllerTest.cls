/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
@IsTest
private class AppConfigControllerTest {

    private static User getStandardUser() {
        List<User> stdUsers = [SELECT Id FROM User WHERE Profile.Name = 'Standard User' AND IsActive = true LIMIT 1];
        return !stdUsers.isEmpty() ? stdUsers[0] : [SELECT Id FROM User WHERE Profile.Name = 'System Administrator' AND IsActive = true LIMIT 1];
    }

    @IsTest
    static void returnsOrgId() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> result = AppConfigController.getConfig();
            Test.stopTest();

            System.assertNotEquals(null, result.get('orgId'), 'orgId should be present');
            System.assertEquals(
                UserInfo.getOrganizationId(),
                result.get('orgId'),
                'orgId should match UserInfo'
            );
        }
    }

    @IsTest
    static void returnsUserId() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> result = AppConfigController.getConfig();
            Test.stopTest();

            System.assertEquals(
                u.Id,
                result.get('userId'),
                'userId should match running user'
            );
        }
    }

    @IsTest
    static void isProductionKeyPresentAndIsBoolean() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> result = AppConfigController.getConfig();
            Test.stopTest();

            // isProduction is present and is a Boolean (true in production orgs,
            // false in sandboxes). We only assert the key exists and is Boolean —
            // asserting the value would break in production orgs.
            System.assertNotEquals(null, result.get('isProduction'), 'isProduction key must be present');
            System.assert(
                result.get('isProduction') instanceof Boolean,
                'isProduction must be a Boolean: ' + result.get('isProduction')
            );
        }
    }

    @IsTest
    static void featureFlagMapPresentAndCorrectType() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> result = AppConfigController.getConfig();
            Test.stopTest();

            System.assertNotEquals(null, result.get('featureFlags'), 'featureFlags map should be present');
            System.assert(
                result.get('featureFlags') instanceof Map<String, Boolean>,
                'featureFlags should be a Map<String, Boolean>'
            );
        }
    }

    @IsTest
    static void returnsUserLocale() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> result = AppConfigController.getConfig();
            Test.stopTest();

            System.assertNotEquals(null, result.get('userLocale'), 'userLocale should be present');
        }
    }

    @IsTest
    static void resultIsJsonSerializable() {
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> result = AppConfigController.getConfig();
            Test.stopTest();

            String json = JSON.serialize(result);
            System.assertNotEquals(null, json, 'result should be JSON serializable');
            System.assert(json.contains('orgId'), 'serialized JSON should contain orgId key');
        }
    }
}
