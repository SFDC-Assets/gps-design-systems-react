// Stub for @lightning-out/application — satisfies @salesforce/agentforce-conversation-client
// which imports LightningOutApplication.
const stub = () => ({
  setAttribute: () => {},
  addEventListener: (_type: string, _fn: EventListener) => {},
  appendChild: () => {},
  createComponent: () => stub(),
  getApplication: () => stub(),
});

export const LOApplication = stub;
export const LOComponent = stub;
export const LightningOutApplication = stub;
export default { LOApplication, LOComponent, LightningOutApplication };
