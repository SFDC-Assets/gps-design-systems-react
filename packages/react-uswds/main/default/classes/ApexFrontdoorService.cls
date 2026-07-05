/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Generates a short-lived frontdoor URL for AgentforceWidget by exchanging
 * the current user session for a UI Bridge API token.
 *
 * NOT cacheable — frontdoor URLs expire (~15 min) and must be fresh per session.
 * Uses the OrgDomain Named Credential so no endpoint URL appears in code.
 */
/**
 * @description Service class that generates short-lived Agentforce frontdoor URLs.
 *              Exchanges the current user's session ID for a UI Bridge API token
 *              using the OrgDomain Named Credential. Must not be cached.
 */
public with sharing class ApexFrontdoorService {

    /**
     * @description Retrieves the current session ID from Auth.SessionManagement.
     *              Extracted as @TestVisible so tests can verify the blank-sessionId
     *              guard without needing to simulate a partial Auth.SessionManagement response.
     * @return The session ID string, or null if the session map does not contain it.
     * @throws AuraHandledException GUEST_SESSION if Auth.SessionManagement throws.
     */
    @TestVisible
    private static String getSessionId() {
        try {
            return (String) Auth.SessionManagement.getCurrentSession().get('SessionId');
        } catch (Exception e) {
            throw new AuraHandledException(
                'GUEST_SESSION: Frontdoor URL requires an authenticated session'
            );
        }
    }

    /**
     * @description Generates a short-lived frontdoor URL for the AgentforceWidget.
     *              Calls the Salesforce UI Bridge API using a Named Credential endpoint.
     * @return Short-lived frontdoor URL string (~15 min expiry, single-use).
     * @throws AuraHandledException GUEST_SESSION if no authenticated session is available.
     * @throws AuraHandledException BRIDGE_ERROR if the UI Bridge API returns non-200.
     * @throws AuraHandledException CALLOUT_FAILED if the HTTP callout throws.
     */
    @AuraEnabled
    public static String getFrontdoorUrl() {
        String sessionId = getSessionId();

        if (String.isBlank(sessionId)) {
            throw new AuraHandledException(
                'GUEST_SESSION: Frontdoor URL requires an authenticated session'
            );
        }

        // Use Named Credential (callout:OrgDomain) so no hardcoded URL appears in code.
        // OrgDomain Named Credential must be configured in Setup → Named Credentials
        // with endpoint: {!$Organization.Domain}.my.salesforce.com
        // The UI Bridge API authenticates via the sid query param rather than a Bearer
        // header, so we append it as a URL parameter after the Named Credential resolves
        // the host — keeping all credential management in Setup, not in code.
        HttpRequest req = new HttpRequest();
        req.setEndpoint(
            'callout:OrgDomain/services/data/v62.0/ui-api/auth/frontdoor-url?sid='
            + EncodingUtil.urlEncode(sessionId, 'UTF-8')
        );
        req.setMethod('GET');

        Http http = new Http();
        HttpResponse res;
        try {
            res = http.send(req);
        } catch (CalloutException e) {
            throw new AuraHandledException('CALLOUT_FAILED: ' + e.getMessage());
        }

        if (res.getStatusCode() != 200) {
            throw new AuraHandledException(
                'BRIDGE_ERROR: Failed to generate frontdoor URL: ' + res.getStatusCode()
            );
        }

        Map<String, Object> body = (Map<String, Object>) JSON.deserializeUntyped(res.getBody());
        return (String) body.get('frontdoorUrl');
    }
}
