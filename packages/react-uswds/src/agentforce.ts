/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Salesforce Agentforce integration components — separate sub-path export.
 * Import via: import { AgentforceWidget } from '@sfgps-ds/react-uswds/agentforce'
 *
 * Kept separate from the main barrel so consumers that do not use Agentforce
 * do not bundle @salesforce/agentforce-conversation-client.
 */
export { AgentforceWidget } from './components/AgentforceWidget';
export type { AgentforceWidgetProps, AgentforceWidgetMode } from './components/AgentforceWidget';
