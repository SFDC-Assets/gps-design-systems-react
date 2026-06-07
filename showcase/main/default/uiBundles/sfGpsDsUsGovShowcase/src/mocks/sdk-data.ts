// Dev stub for @salesforce/sdk-data.
// The showcase runs against MockGateway locally — GraphQLGateway (which calls
// createDataSDK) is never instantiated in the dev/showcase context.
// In a deployed UIBundle the real platform module replaces this alias.

export const gql = (strings: TemplateStringsArray, ...values: unknown[]) =>
  String.raw({ raw: strings }, ...values);

export const createDataSDK = async (): Promise<never> => {
  throw new Error(
    '@salesforce/sdk-data is not available outside a Salesforce UIBundle. ' +
      'Use MockGateway or LwcCallbackGateway in dev/test environments.'
  );
};
