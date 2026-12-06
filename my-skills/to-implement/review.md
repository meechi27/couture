# Code Review

## Important

### 1. Unexpected submission errors are caught without logging or observability
- **Where:** `submitDemandAction` (`src/features/demand/ui/demand-form.tsx`)
- **What is wrong:** The `catch` block around `submitDemand` discards the thrown error without recording any diagnostic context. While the user sees a generic fallback message, network failures or unexpected server-action exceptions leave no trace for debugging or monitoring.
- **Pattern:** 23. Logging and observability (and 14. Error handling)
- **Research:** Client-side error logging and observability for Next.js Server Actions

## Minor

### 2. `DemandForm` combines action wiring, focus/modal side effects, and all markup in a single file
- **Where:** `DemandForm` (`src/features/demand/ui/demand-form.tsx`)
- **What is wrong:** Action error adaptation, styling helpers, invalid-field focus management, dialog focus-trap/Escape/scroll-lock effects, all form field markup, and the success dialog live in one component file, increasing coupling and making the component harder to read and test in isolation.
- **Pattern:** 11. File and class size (and 17. Separation of concerns)
- **Research:** Splitting container and presentational components in React
