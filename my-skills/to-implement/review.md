# Code Review

## Blocker

### 1. Uncontrolled `defaultValue` and `defaultChecked` do not repopulate fields after React 19 form reset
- **Where:** `DemandForm` (`src/features/demand/ui/demand-form.tsx`) and `PhoneInput` (`src/features/demand/ui/phone-input.tsx`)
- **What is wrong:** `DemandForm` binds `useActionState` to the `<form action>` prop while leaving all inputs uncontrolled with `defaultValue` and `defaultChecked`. In React 19, completing a `<form action>` automatically resets uncontrolled form controls in the DOM, and updating `defaultValue` or `defaultChecked` on already-mounted inputs does not restore user-entered values. As a result, validation or unexpected submission failures will still clear the user's inputs instead of preserving them as required by Step 4.
- **Pattern:** 13. Correctness (and 1. Missing)
- **Research:** React 19 `<form action>` automatic reset behavior; React `defaultValue` vs. controlled inputs or form `key` remounting

## Important

### 2. Unexpected submission errors are caught without logging or observability
- **Where:** `submitDemandAction` (`src/features/demand/ui/demand-form.tsx`)
- **What is wrong:** The `catch` block around `submitDemand` discards the thrown error without recording any diagnostic context. While the user sees a generic fallback message, network failures or unexpected server-action exceptions leave no trace for debugging or monitoring.
- **Pattern:** 23. Logging and observability (and 14. Error handling)
- **Research:** Client-side error logging and observability for Next.js Server Actions

## Minor

### 3. `DemandForm` combines action wiring, focus/modal side effects, and all markup in a single 301-line file
- **Where:** `DemandForm` (`src/features/demand/ui/demand-form.tsx`)
- **What is wrong:** Action error adaptation, styling helpers, invalid-field focus management, dialog focus-trap/Escape/scroll-lock effects, all form field markup, and the success dialog live in one component file, increasing coupling and making the component harder to read and test in isolation.
- **Pattern:** 11. File and class size (and 17. Separation of concerns)
- **Research:** Splitting container and presentational components in React
