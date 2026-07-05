/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * useWizardStep — wires React Hook Form + Zod to a single wizard step.
 *
 * Returns everything a step component needs:
 *   - register / control / watch / setValue  (from RHF, for input binding)
 *   - errors                                  (field-level validation messages)
 *   - handleStepSubmit                        (validates, merges to store, calls onNext)
 *   - isSubmitting                            (blocks the Next button during async ops)
 *
 * The step component renders USWDS Input components. It does NOT manage global
 * state directly — that is the store's job.
 *
 * USAGE
 *
 *   const stepOneSchema = z.object({
 *     firstName: z.string().min(2, 'First name must be at least 2 characters'),
 *     lastName:  z.string().min(2, 'Last name must be at least 2 characters'),
 *     email:     z.string().email('Enter a valid email address'),
 *   });
 *
 *   function StepOne({ onNext }: { onNext: () => void }) {
 *     const { payload, updatePayload } = useFoiaWizard();
 *     const { register, errors, handleStepSubmit } = useWizardStep({
 *       schema: stepOneSchema,
 *       storePayload: payload,
 *       updatePayload,
 *       onNext,
 *     });
 *     return (
 *       <form onSubmit={handleStepSubmit}>
 *         <Input fieldName="firstName" label="First name" {...register('firstName')} />
 *         {errors.firstName && <ErrorMessage>{errors.firstName.message}</ErrorMessage>}
 *         <Button type="submit" label="Next" />
 *       </form>
 *     );
 *   }
 */
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { ZodSchema, z } from 'zod';
import type {
  UseFormRegister,
  UseFormWatch,
  UseFormSetValue,
  FieldErrors,
  Control,
  DefaultValues,
} from 'react-hook-form';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface UseWizardStepOptions<
  TSchema extends ZodSchema,
  TPayload extends Record<string, unknown>,
> {
  /** Zod schema for this step's fields only. Validates on submit. */
  schema: TSchema;
  /**
   * The current store payload. The step reads its `defaultValues` from here
   * so the user sees their previous answers when navigating back.
   */
  storePayload: TPayload;
  /** Store action to merge validated step data into the global payload. */
  updatePayload: (stepData: Partial<TPayload>) => void;
  /** Called by the orchestrator to advance to the next step. */
  onNext: () => void;
}

export interface UseWizardStepResult<TSchema extends ZodSchema> {
  register: UseFormRegister<z.infer<TSchema>>;
  control: Control<z.infer<TSchema>>;
  watch: UseFormWatch<z.infer<TSchema>>;
  setValue: UseFormSetValue<z.infer<TSchema>>;
  errors: FieldErrors<z.infer<TSchema>>;
  isSubmitting: boolean;
  /**
   * Pass directly to `<form onSubmit={handleStepSubmit}>`.
   * Runs Zod validation → on success, merges data to the store and calls onNext.
   */
  handleStepSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useWizardStep<
  TSchema extends ZodSchema,
  TPayload extends Record<string, unknown>,
>({
  schema,
  storePayload,
  updatePayload,
  onNext,
}: UseWizardStepOptions<TSchema, TPayload>): UseWizardStepResult<TSchema> {
  type FormValues = z.infer<TSchema>;

  const {
    register,
    control,
    watch,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    // Pre-populate from the global store so back-navigation preserves input.
    // Cast required: storePayload keys overlap with schema keys but TypeScript
    // can't prove the exact subset relationship at compile time.
    defaultValues: storePayload as DefaultValues<FormValues>,
  });

  const handleStepSubmit = handleSubmit((data: FormValues) => {
    // Only runs when Zod validation passes.
    updatePayload(data as Partial<TPayload>);
    onNext();
  });

  return {
    register,
    control,
    watch,
    setValue,
    errors,
    isSubmitting,
    handleStepSubmit,
  };
}
