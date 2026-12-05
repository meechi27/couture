# Demand Form Submission Lifecycle Plan

## Overview
Upgrade the existing demand submission flow in `DemandForm` and `SubmitDemandButton` to use React 19 Form Actions (`useActionState` and `useFormStatus`). This replaces the manual `onSubmit` handler with managed action state, automatic pending tracking, double-submit prevention, and resilient handling of unexpected submission errors.

## Goals and Non-Goals
### Goals
- Track form submission pending state declaratively using React 19 `useActionState` and `useFormStatus`.
- Prevent duplicate submissions by disabling `SubmitDemandButton` and displaying a submitting label while an action is in flight.
- Catch unexpected runtime or network errors during submission and surface a form-level error message under the form fields.
- Preserve existing field-level validation error display, invalid-field focus management, and success dialog behavior.

### Non-Goals
- Changing where or how demand data is validated, transmitted, or stored on the backend.
- Refactoring other forms in the application outside `DemandForm` and `SubmitDemandButton`.
- Redesigning the visual layout or success modal structure.

## Constraints and Assumptions
- The project runs React 19 with Next.js App Router client/server action support.
- The existing `submitDemand` action contract remains the underlying submission mechanism, wrapped or adapted as needed to match the `useActionState` signature `(previousState, formData)`.
- Form-level error feedback follows the existing inline error styling placed below the form fields and above the submit button.

## Architecture
### Components and Responsibilities
- **`DemandForm` (`src/features/demand/ui/demand-form.tsx`)**:
  - Owns the `useActionState` hook and binds the returned action function to the `<form action={...}>` prop.
  - Defines an action state shape containing field-level validation errors, an optional form-level error message for unexpected failures, and an optional success message (or submission status).
  - Wraps the call to `submitDemand` in error handling so thrown exceptions are converted into a safe form-level error state rather than crashing or leaving the UI stuck.
  - Continues managing UI side effects: focusing the first invalid field when field errors update, and opening/dismissing the success dialog when a submission succeeds.
- **`SubmitDemandButton` (`src/features/demand/ui/submit-demand-button.tsx`)**:
  - Reads `pending` from `useFormStatus()` as a direct descendant of `<form>`.
  - Disables the button (`disabled={pending}`) to block double-clicks and switches its label to a submitting state while `pending` is true.

### Data Flow
1. User submits the form; React invokes the `useActionState` action with the previous state and `FormData` without requiring manual `preventDefault()`.
2. `useFormStatus` inside `SubmitDemandButton` immediately transitions `pending` to `true`, disabling the button and updating its label.
3. The action invokes `submitDemand(formData)`:
   - On validation failure, it returns field-level errors to `DemandForm`, which highlights invalid fields and focuses the first invalid input.
   - On unexpected exception, it catches the error and returns a form-level error message displayed under the fields.
   - On success, it returns the success message, triggering the success modal and allowing the form to reset.
4. Once the action resolves, `pending` returns to `false` and the button re-enables.

## Technology Choices
- **React 19 `useActionState` over manual `useState` + `onSubmit`**: Eliminates boilerplate `preventDefault()` and manual loading flags, centralizes action result state, and integrates natively with `<form action={...}>`. Tradeoff: couples the form lifecycle to React 19's action semantics, including automatic form reset behavior on uncontrolled inputs.
- **React 19 `useFormStatus` over prop drilling**: Allows `SubmitDemandButton` to read the parent form's pending state directly without adding props to `SubmitDemandButton` or coupling it to `DemandForm` state. Tradeoff: `SubmitDemandButton` must remain rendered inside a `<form>` element to receive status updates.

## Risks and Open Unknowns
- **Automatic form reset on validation error**: React `<form action={...}>` automatically resets uncontrolled inputs after an action completes. If field validation fails, user-entered values could be cleared unless values are preserved or controlled.
- **Dialog dismissal state**: Because `useActionState` owns the returned action state, dismissing the success modal may require local UI state or a reset trigger so closing the modal does not conflict with the last action result.

## Research List
- **React 19 `useActionState`** — matters because it manages form submission state, pending status, and returned errors/results in one place.
- **React 19 `useFormStatus`** — matters because it lets child submit buttons read the parent form's pending state without prop drilling.
- **React Form Actions (`action` prop vs `onSubmit`)** — matters because switching from `onSubmit` to `action` changes how form data, automatic input resets, and error handling flow.

## Definition of Done
- `DemandForm` uses `useActionState` with `<form action={...}>` instead of a manual `onSubmit` handler.
- `SubmitDemandButton` uses `useFormStatus` to disable itself and display a submitting label while the request is in flight, preventing double-clicks.
- Unexpected errors thrown during submission are caught and shown as an inline form-level error under the fields.
- Field-level validation errors, invalid-field focus, and success dialog dismissal continue to work as expected.
