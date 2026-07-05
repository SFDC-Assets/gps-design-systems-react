/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
@IsTest
private class ContactControllerTest {

    @TestSetup
    static void makeData() {
        Account acct = new Account(Name = 'Test Account');
        insert acct;

        insert new List<Contact>{
            new Contact(FirstName='Alice', LastName='Smith', AccountId=acct.Id, Email='alice@test.com'),
            new Contact(FirstName='Bob', LastName='Jones', AccountId=acct.Id, Email='bob@test.com'),
            new Contact(FirstName='Alice', LastName='Brown', AccountId=acct.Id, Email='alice2@test.com')
        };
    }

    private static User getStandardUser() {
        List<User> stdUsers = [SELECT Id FROM User WHERE Profile.Name = 'Standard User' AND IsActive = true LIMIT 1];
        return !stdUsers.isEmpty() ? stdUsers[0] : [SELECT Id FROM User WHERE Profile.Name = 'System Administrator' AND IsActive = true LIMIT 1];
    }

    private static ContactController.GetContactsOptions opts(String accountId, String search, Integer pageSize) {
        ContactController.GetContactsOptions o = new ContactController.GetContactsOptions();
        o.accountId  = accountId;
        o.search     = search;
        o.pageSize   = pageSize;
        o.pageToken  = null; // first page
        return o;
    }

    @IsTest
    static void returnsRecordsForAccount() {
        User u = getStandardUser();
        System.runAs(u) {
            Account acct = [SELECT Id FROM Account LIMIT 1];
            Test.startTest();
            Map<String, Object> result = ContactController.getContacts(opts(acct.Id, null, 20));
            Test.stopTest();

            List<Object> records = (List<Object>) result.get('records');
            System.assertEquals(3, records.size(), 'Should return 3 contacts');
        }
    }

    @IsTest
    static void blankAccountIdReturnsOrgWideContacts() {
        // When accountId is blank/null the controller queries all org Contacts
        // (showcase / org-wide mode) rather than throwing.
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> result = ContactController.getContacts(opts('', null, 20));
            Test.stopTest();

            List<Object> records = (List<Object>) result.get('records');
            // @TestSetup inserted 3 contacts with no accountId filter — all visible
            System.assert(records.size() >= 3, 'Org-wide query should return at least 3 contacts');
        }
    }

    @IsTest
    static void orgWideSearchFiltersResults() {
        // Null accountId + search string uses the org-wide + LIKE branch
        User u = getStandardUser();
        System.runAs(u) {
            Test.startTest();
            Map<String, Object> result = ContactController.getContacts(opts(null, 'Alice', 20));
            Test.stopTest();

            List<Object> records = (List<Object>) result.get('records');
            System.assertEquals(2, records.size(), 'Org-wide search for Alice should return 2 contacts');
        }
    }

    @IsTest
    static void searchFiltersResults() {
        User u = getStandardUser();
        System.runAs(u) {
            Account acct = [SELECT Id FROM Account LIMIT 1];
            Test.startTest();
            Map<String, Object> result = ContactController.getContacts(opts(acct.Id, 'Alice', 20));
            Test.stopTest();

            List<Object> records = (List<Object>) result.get('records');
            System.assertEquals(2, records.size(), 'Should return 2 Alice contacts');
        }
    }

    @IsTest
    static void pageSizeExceededThrows() {
        // AuraHandledException.getMessage() returns 'Script-thrown exception' in test
        // context (platform sanitisation, API v62+). We assert that an exception is
        // thrown and accept either the full message or the sanitised form.
        Account acct = [SELECT Id FROM Account LIMIT 1];
        Test.startTest();
        Boolean threw = false;
        try {
            ContactController.getContacts(opts(acct.Id, null, 101)); // cap is now 100
        } catch (AuraHandledException e) {
            threw = true;
            String msg = e.getMessage();
            if (!msg.contains('Script-thrown')) {
                System.assert(msg.contains('PAGE_SIZE_EXCEEDED'), 'Should contain PAGE_SIZE_EXCEEDED: ' + msg);
            }
        }
        Test.stopTest();
        System.assert(threw, 'pageSize=101 must throw AuraHandledException (cap is 100)');
    }

    @IsTest
    static void resultIsJsonSerializable() {
        User u = getStandardUser();
        System.runAs(u) {
            Account acct = [SELECT Id FROM Account LIMIT 1];
            Test.startTest();
            Map<String, Object> result = ContactController.getContacts(opts(acct.Id, null, 20));
            Test.stopTest();

            String json = JSON.serialize(result);
            System.assert(json.contains('records'), 'JSON should contain records key');
        }
    }

    @IsTest
    static void nextPageTokenPresentWhenResultsEqualPageSize() {
        // Exercises the nextPageToken non-null branch (line 113 in ContactController).
        // Insert exactly pageSize=3 contacts so contacts.size() == limitSize.
        User u = getStandardUser();
        System.runAs(u) {
            Account acct = [SELECT Id FROM Account LIMIT 1];
            Test.startTest();
            // pageSize=3, @TestSetup inserted 3 contacts → results fill the page
            Map<String, Object> result = ContactController.getContacts(opts(acct.Id, null, 3));
            Test.stopTest();

            String nextPageToken = (String) result.get('nextPageToken');
            System.assertNotEquals(
                null, nextPageToken,
                'nextPageToken should be set when results fill the page'
            );
            // Cursor is now a Base64-encoded keyset (last-seen Name), not 'page-N'
            System.assert(
                !nextPageToken.startsWith('page-'),
                'nextPageToken must not use the old page-N format (cursor fix): ' + nextPageToken
            );
            System.assert(
                nextPageToken.length() > 0,
                'nextPageToken must be a non-empty Base64 cursor string'
            );
        }
    }

    @IsTest
    static void nextPageTokenNullWhenResultsUnderPageSize() {
        // Verifies the nextPageToken null branch — results fewer than pageSize.
        User u = getStandardUser();
        System.runAs(u) {
            Account acct = [SELECT Id FROM Account LIMIT 1];
            Test.startTest();
            // pageSize=10 > 3 contacts → results do not fill the page
            Map<String, Object> result = ContactController.getContacts(opts(acct.Id, null, 10));
            Test.stopTest();

            System.assertEquals(
                null, result.get('nextPageToken'),
                'nextPageToken should be null when results are under page size'
            );
        }
    }
}
