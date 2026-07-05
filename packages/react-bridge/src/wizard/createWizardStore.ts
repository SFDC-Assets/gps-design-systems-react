/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * createWizardStore — factory that builds a typed Zustand store for
 * multi-step wizard forms. Replaces the OmniScript JSON Data layer.
 *
 * ┌─────────────────────────────────────────────────────────────────────────┐
 * │  MENTAL MODEL                                                           │
 * │                                                                         │
 * │  Zustand   = Global memory. Holds the accumulated payload across        │
 * │              all steps. Survives re-mounts and step navigation.         │
 * │                                                                         │
 * │  RHF + Zod = Local validation. Each step validates only its own        │
 * │              fields before allowing forward navigation. Steps are       │
 * │              decoupled — StepOne doesn't know StepTwo exists.           │
 * │                                                                         │
 * │  Gateway   = Integration point. The orchestrator calls                  │
 * │              gateway.post(resource, store.getState().payload) once,     │
 * │              after the final step validates. Apex / Flow handles        │
 * │              the rest — React never orchestrates backend logic.         │
 * └─────────────────────────────────────────────────────────────────────────┘
 *
 * USAGE
 *
 *   // 1. Define the shape of your complete wizard payload (all steps combined)
 *   interface FoiaPayload {
 *     agency: string;
 *     subject: string;
 *     body: string;
 *     format: string;
 *     feeWaiver: boolean;
 *   }
 *
 *   // 2. Create the store once, at module scope (not inside a component)
 *   export const useFoiaWizard = createWizardStore<FoiaPayload>({
 *     agency: '',
 *     subject: '',
 *     body: '',
 *     format: '',
 *     feeWaiver: false,
 *   });
 *
 *   // 3. In a step component, use it like any Zustand store
 *   function StepTwo() {
 *     const { payload, updatePayload } = useFoiaWizard();
 *     const { register, handleSubmit } = useForm({
 *       resolver: zodResolver(stepTwoSchema),
 *       defaultValues: { subject: payload.subject, body: payload.body },
 *     });
 *     const onSubmit = (data) => { updatePayload(data); onNext(); };
 *   }
 *
 *   // 4. In the orchestrator, submit the complete payload
 *   function FoiaWizard() {
 *     const { payload, reset } = useFoiaWizard();
 *     const { mutate: submit } = useGatewayMutation('foia.create');
 *     const onFinalSubmit = () => submit(payload, { onSuccess: reset });
 *   }
 */
import { create } from 'zustand';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface WizardStore<T extends Record<string, unknown>> {
  /** Accumulated payload — the data built up across all steps. */
  payload: T;
  /**
   * Merge partial data from the current step into the global payload.
   * Called in each step's onSubmit after RHF + Zod validation passes.
   */
  updatePayload: (stepData: Partial<T>) => void;
  /** Reset the payload to its initial values. Called after successful submission. */
  reset: () => void;
}

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------

/**
 * Creates a typed Zustand store for a wizard with the given initial payload.
 *
 * @param initialPayload - The default values for every field across all steps.
 *   These become the `defaultValues` each step's useForm resolver reads from
 *   `store.payload`, ensuring the user sees their previous answers if they
 *   navigate back.
 */
export function createWizardStore<T extends Record<string, unknown>>(
  initialPayload: T
) {
  return create<WizardStore<T>>((set) => ({
    payload: { ...initialPayload },

    updatePayload: (stepData) =>
      set((state) => ({
        payload: { ...state.payload, ...stepData },
      })),

    reset: () =>
      set({ payload: { ...initialPayload } }),
  }));
}
