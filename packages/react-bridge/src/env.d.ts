// Ambient declaration for Node.js process.env — used in MockGateway and
// AppConfigProvider (NODE_ENV) and MockGateway (MOCK_LATENCY_MS).
// This avoids a @types/node dependency while still satisfying the TypeScript
// DTS build.
declare const process: {
  env: {
    NODE_ENV?: string;
    MOCK_LATENCY_MS?: string;
    [key: string]: string | undefined;
  };
};

// @salesforce/sdk-data is only available in the Salesforce runtime bundle.
// Callers in local dev use MockGateway instead. This ambient declaration
// satisfies the TypeScript DTS build without requiring the package at install time.
declare module '@salesforce/sdk-data' {
  export function createDataSDK(): Promise<{
    graphql?: (options: { query: string; variables?: Record<string, unknown> }) => Promise<{
      data?: unknown;
      errors?: Array<{ message: string; path?: string[] }>;
    }>;
  }>;
  export function gql(strings: TemplateStringsArray, ...values: unknown[]): string;
}
