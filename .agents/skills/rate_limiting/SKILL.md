---
name: Rate Limiting & Code Analysis
description: Triggers when the user asks about rate limiting, throttling, debouncing, or analyzing previous implementations.
---

# Rate Limiting & Code Analysis Guidelines

When you are asked to handle rate limiting, or to analyze previous implementations to keep existing logic intact, adhere strictly to these guidelines:

1. **Analyze Before Changing**: Always rigorously analyze the previous implementation before modifying or replacing code. Ensure you fully understand how the current logic handles limits, state, and edge cases so you do not accidentally remove essential safeguards.
2. **Preserve Existing Limits**: When refactoring or updating components, verify that existing rate limiting, debouncing, or throttling mechanisms are strictly preserved to prevent API abuse or performance degradation.
3. **Frontend Throttling & Debouncing**: Implement `debounce` or `throttle` (e.g., via custom React hooks like `useDebounce` or utility libraries) for high-frequency user actions, such as typing in search fields, rapid button clicks, or window resizing.
4. **Graceful Error Handling (429s)**: If an API rate limit is hit, gracefully handle `429 Too Many Requests` responses. Read headers like `Retry-After` if available, and display clear, user-friendly toast messages indicating they should wait before trying again.
5. **Disable Interactive Elements**: Automatically disable submission buttons and show loading spinners while waiting for an API response to naturally rate-limit duplicate user submissions.

---
name: Production Ready
description: Triggers when the user asks for production-ready code, production grade, enterprise quality, or best practices.
---

# Production Ready Guidelines

When asked to produce production-ready code, ensure the following standards are strictly met:

1. **Robust Error Handling**: Wrap API calls and async logic in `try/catch` blocks. Never leave catch blocks empty. Surface user-friendly error messages (e.g., using toast notifications) and log detailed errors for debugging.
2. **Type Safety**: Strictly define TypeScript interfaces and types for all props, states, and API payloads. Avoid using `any`.
3. **Accessibility (a11y)**: Include `aria-labels` on interactive elements, ensure keyboard navigability, and maintain adequate color contrast.
4. **Performance**: Avoid unnecessary re-renders. Use `useMemo` and `useCallback` where computationally heavy or when passing props to memoized children. Extract heavy SVG graphics or static assets.
5. **Loading States**: Always implement disabled states and visual loading indicators (e.g., spinners or skeleton loaders) during data fetching or mutations.
6. **Code Organization**: Extract complex business logic into custom hooks. Keep components small, focused, and purely presentational where possible.
