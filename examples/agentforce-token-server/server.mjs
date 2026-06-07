/**
 * AgentforceTokenServer — reference backend for frontdoor URL generation.
 *
 * The ACC SDK's AgentforceWidget requires a short-lived frontdoor URL generated
 * server-side via the Salesforce UI Bridge API. This example shows the minimal
 * Express route that obtains the URL and returns it to the browser.
 *
 * SECURITY NOTES
 * ─────────────────────────────────────────────────────────────────────────────
 * - Never generate frontdoor URLs client-side or expose credentials in JS.
 * - The client_secret and client_credentials flow must stay on the backend.
 * - Frontdoor URLs are short-lived (~15 min) and single-use.
 * - Rotate credentials via the External Client App setup page in Salesforce.
 *
 * PREREQUISITES
 * ─────────────────────────────────────────────────────────────────────────────
 * 1. Create an External Client App in Setup → External Client Apps.
 *    OAuth Flows: Enable "Client Credentials" and optionally "Authorization Code".
 *    Scopes: api, lightning, refresh_token.
 * 2. Add your web server domain to Trusted Domains for Inline Frames (Lightning Out).
 * 3. Set environment variables (see .env.example below).
 * 4. npm install express node-fetch (or use the native fetch available in Node 18+).
 *
 * USAGE
 * ─────────────────────────────────────────────────────────────────────────────
 *   node server.mjs
 *
 * Then in AgentforceWidget:
 *   const { frontdoorUrl } = await fetch('/api/agentforce-token').then(r => r.json());
 *   <AgentforceWidget frontdoorUrl={frontdoorUrl} agentId="0Xx..." />
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT ?? 3001;

// ─── Environment variables ────────────────────────────────────────────────────
//
//   SF_ORG_URL        https://myorg.my.salesforce.com
//   SF_CLIENT_ID      Consumer Key from the External Client App
//   SF_CLIENT_SECRET  Consumer Secret from the External Client App
//
// Store these in a .env file (never commit it). Use dotenv or a secrets manager.

const {
  SF_ORG_URL,
  SF_CLIENT_ID,
  SF_CLIENT_SECRET,
} = process.env;

// ─── Token endpoint ───────────────────────────────────────────────────────────

/**
 * POST /api/agentforce-token
 *
 * Returns { frontdoorUrl: string } for use as the AgentforceWidget prop.
 *
 * Step 1: obtain an access_token from Salesforce OAuth client_credentials flow.
 * Step 2: exchange the access_token for a frontdoor URL via the UI Bridge API.
 */
app.post('/api/agentforce-token', async (req, res) => {
  if (!SF_ORG_URL || !SF_CLIENT_ID || !SF_CLIENT_SECRET) {
    res.status(500).json({ error: 'Server not configured: missing SF_ env vars' });
    return;
  }

  try {
    // ── Step 1: Client Credentials OAuth flow ──────────────────────────────────
    const tokenRes = await fetch(`${SF_ORG_URL}/services/oauth2/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: SF_CLIENT_ID,
        client_secret: SF_CLIENT_SECRET,
      }),
    });

    if (!tokenRes.ok) {
      const body = await tokenRes.text();
      console.error('OAuth token request failed:', tokenRes.status, body);
      res.status(502).json({ error: 'Failed to obtain access token' });
      return;
    }

    const { access_token, instance_url } = await tokenRes.json();
    const orgUrl = instance_url ?? SF_ORG_URL;

    // ── Step 2: UI Bridge API — generate frontdoor URL ─────────────────────────
    // Ref: https://developer.salesforce.com/docs/platform/accsdk/guide/acc-sdk-integrate.html
    const bridgeRes = await fetch(
      `${orgUrl}/services/data/v62.0/ui-api/auth/frontdoor-url`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${access_token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ usecase: 'LightningOut' }),
      }
    );

    if (!bridgeRes.ok) {
      const body = await bridgeRes.text();
      console.error('UI Bridge API request failed:', bridgeRes.status, body);
      res.status(502).json({ error: 'Failed to obtain frontdoor URL' });
      return;
    }

    const { frontdoorUrl } = await bridgeRes.json();
    res.json({ frontdoorUrl });
  } catch (err) {
    console.error('Unexpected error in /api/agentforce-token:', err);
    res.status(500).json({ error: String(err) });
  }
});

// ─── Health check ─────────────────────────────────────────────────────────────

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', configured: !!(SF_ORG_URL && SF_CLIENT_ID && SF_CLIENT_SECRET) });
});

app.listen(PORT, () => {
  console.log(`AgentforceTokenServer listening on http://localhost:${PORT}`);
  if (!SF_ORG_URL) console.warn('  Warning: SF_ORG_URL not set');
  if (!SF_CLIENT_ID) console.warn('  Warning: SF_CLIENT_ID not set');
  if (!SF_CLIENT_SECRET) console.warn('  Warning: SF_CLIENT_SECRET not set');
});
