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
