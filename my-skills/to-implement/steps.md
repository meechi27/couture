## Step 1
- [x] **Title:** Disable `SubmitDemandButton` and show submitting text using `useFormStatus`

**Concept:** Reading parent form submission status in a child component with `useFormStatus`

**How to do it:** Update `src/features/demand/ui/submit-demand-button.tsx` as a Client Component so it reads the `pending` flag from React's `useFormStatus` hook. Disable the submit button whenever `pending` is true (with appropriate disabled styling) to block double-clicks, and switch the button label between the default label and a "Submitting…" label while pending.

**Research:** React 19 `useFormStatus`

## Step 2
- [x] **Title:** Define the action state contract and update `submitDemand` for `useActionState`

**Concept:** Action state modeling and server action signature alignment

**How to do it:** Define an action state type in `src/features/demand/demand-form.types.ts` (or `src/features/demand/demand-action.types.ts`) that includes field-level validation errors, an optional form-level error message, an optional success message, and optional preserved field values. Update `submitDemand` in `src/features/demand/actions/submit-demand.ts` directly to accept `(previousState, formData)` and return this action state: returning field errors and the submitted field values on validation failure, and returning the success message with cleared errors and values on success.

**Research:** React 19 `useActionState` action signature

## Step 3
- [x] **Title:** Wire `DemandForm` to `useActionState` with client-side error catching

**Concept:** Declarative form submission lifecycle and network/transport error handling

**How to do it:** In `src/features/demand/ui/demand-form.tsx`, replace the manual `handleSubmit` handler and standalone validation error state with `useActionState` initialized with a client-side submission function that calls `submitDemand(previousState, formData)` inside a `try/catch` block (so network or unexpected server-action failures return a user-facing form-level error and preserve the submitted field values). Pass the returned action to the `<form>` element's `action` prop, remove manual `preventDefault()`, `FormData` construction, and `form.reset()`, update the invalid-field focus effect to read from the action state, and trigger the success dialog from the action state's success message with local dismissal state.

**Research:** React Form Actions (`action` prop vs `onSubmit`)

## Step 4
- [x] **Title:** Render form-level errors and preserve field values on failed submissions

**Concept:** Inline form-level error feedback and preserving uncontrolled input values across failed actions

**How to do it:** In `src/features/demand/ui/demand-form.tsx`, render the action state's form-level error message inline below the form fields and above `SubmitDemandButton` using accessible alert semantics and styling consistent with existing field errors. Pass the preserved field values from the action state as default values to each form control (text inputs, phone input, size radio group, and textareas) so user-entered values remain populated after a validation or unexpected submission failure, while resetting cleanly after a successful submission.

**Research:** Uncontrolled form input reset behavior in React 19 Form Actions

# AFTER REVIEW
**Round 1**

## Step 5
- [x] **Title:** Support controlled `value` and `onChange` in `PhoneInput`

**Concept:** Controlled input interface for a reusable form control component

**How to do it:** Update `PhoneInput` in `src/features/demand/ui/phone-input.tsx` to accept controlled `value` and `onChange` props instead of relying on uncontrolled `defaultValue` and direct DOM `input.value` mutation, while keeping the Algerian digit-only sanitization and 9/10-digit max-length enforcement before passing the sanitized value to `onChange`.

**Research:** Controlled vs. uncontrolled React input components

## Step 6
- [x] **Title:** Manage controlled field values in `DemandForm` across `useActionState` submissions

**Concept:** Synchronizing controlled form state with `useActionState` outcomes

**How to do it:** In `src/features/demand/ui/demand-form.tsx`, manage the five demand field values (`customerName`, `phone`, `size`, `measurements`, `notes`) as controlled state and bind `value` / `onChange` (and `checked` / `onChange` for the size radio buttons) instead of `defaultValue` and `defaultChecked`. Keep the controlled values intact when validation or unexpected submission fails, and clear them back to empty values when a submission succeeds.

**Research:** React 19 `useActionState` with controlled form inputs

**Round 2**

## Step 7
- [x] **Title:** Create a shared structured client error-logging helper in `src/shared/lib/`

**Concept:** Centralized structured client-side error logging without PII

**How to do it:** Create `src/shared/lib/log-client-error.ts` exporting a helper that accepts non-PII context metadata (such as feature and action names) and the caught unknown error, normalizes the error into a structured payload (error message/name and context), and logs it via `console.error` as a single hook point for future monitoring.

**Research:** Structured client-side error logging and PII-safe error serialization

## Step 8
- [x] **Title:** Log unexpected submission failures in `submitDemandAction`

**Concept:** Error observability at the Server Action client boundary

**How to do it:** Update `submitDemandAction` in `src/features/demand/ui/demand-form.tsx` to bind the caught error in its `catch` block and call the shared client error-logging helper with demand submission context (excluding any user-entered form fields), while continuing to return the generic `formError` and preserved values.

**Research:** Client-side error logging and observability for Next.js Server Actions
