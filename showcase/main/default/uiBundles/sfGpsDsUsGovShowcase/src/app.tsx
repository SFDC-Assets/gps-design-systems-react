import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { SfGpsDsUsGovProvider } from '@sfgps-ds/react-uswds';
import { OntarioProvider } from '@sfgps-ds/react-ontario';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppConfigProvider, GatewayProvider, MockGateway } from '@sfgps-ds/react-bridge';
import './uswds.min.css';
import '@sfgps-ds/react-uswds/dist/styles.css';
import '@ontario-theme-css';
import { routes } from './routes';

const sfdc = (globalThis as Record<string, unknown>)['SFDC_ENV'] as
  | { basePath?: string; assetsBasePath?: string }
  | undefined;

const basename =
  typeof sfdc?.basePath === 'string'
    ? sfdc.basePath.replace(/\/+$/, '')
    : undefined;

const assetsBasePath = sfdc?.assetsBasePath ?? '/uswds-assets';
const ontarioAssetsBasePath = sfdc?.assetsBasePath
  ? sfdc.assetsBasePath.replace(/uswds-assets\/?$/, 'ontario-assets')
  : './ontario-assets';

// In a deployed UIBundle, SFDC_ENV carries org context injected by the LWR host.
// Here we map it into the AppConfig shape; fields default to safe values if absent.
const appConfig = (globalThis as Record<string, unknown>)['__APP_CONFIG__'] as
  | Record<string, unknown>
  | undefined;

// Dev gateway: MockGateway serves static handlers registered here and in pages.
// In production the UIBundle LWC host swaps this for LwcCallbackGateway.
const queryClient = new QueryClient();
const devGateway = new MockGateway();

// FOIA wizard — simulates Apex creating a FOIA case record.
// In production: LwcCallbackGateway.dispatch → Apex @AuraEnabled createFoiaCase().
devGateway.on('foia.create.post', async (_params, body) => {
  await new Promise((r) => setTimeout(r, 1000)); // simulate Apex round-trip
  const payload = body as Record<string, unknown>;
  const agency = (payload?.agency as string) || 'unknown';
  return { caseNumber: `FOIA-${agency.toUpperCase()}-${Date.now().toString(36).toUpperCase()}` };
});

const router = createBrowserRouter(routes, { basename });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AppConfigProvider config={appConfig ?? {}}>
        <GatewayProvider gateway={devGateway}>
          <SfGpsDsUsGovProvider assetsBasePath={assetsBasePath}>
            <OntarioProvider assetsBasePath={ontarioAssetsBasePath}>
              <RouterProvider router={router} />
            </OntarioProvider>
          </SfGpsDsUsGovProvider>
        </GatewayProvider>
      </AppConfigProvider>
    </QueryClientProvider>
  </StrictMode>
);
