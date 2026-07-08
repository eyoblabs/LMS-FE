# Project Architecture & Guidelines

These rules apply to all agent interactions within this workspace to ensure clean, consistent, and maintainable code.

## 1. SVG Handling Rule
Never hardcode SVGs inline in React components. Always extract SVG code into dedicated `.svg` files within the `public/icons/` directory (or similar asset directories) and import them using Next.js `<Image />` tags or standard `<img>` tags. This keeps the DOM and components clean, maximizes cacheability, and improves readability.

## 2. Global Styling & Tailwind
- **Avoid Arbitrary Values**: Avoid using hardcoded hex values (e.g., `text-[#d9a441]`) in Tailwind classes whenever possible. Instead, use the global CSS variables defined in the `src/app/globals.css` `@theme` block.
- **Font Classes**: Do not use inline font variables like `font-[family-name:var(--font-geist-sans)]`. Use the global utility classes like `font-sans`, `font-bricolage`, or `font-manrope`.

## 3. Forms & State Management
- **Global State**: Use Zustand for global state management (e.g., auth tokens, user profiles). Place stores in `src/app/stores/` or `src/stores/`.
- **Form Validation**: Always use `react-hook-form` paired with `@hookform/resolvers/zod` for forms. Define Zod schemas centrally in `lib/form-validation.ts`.
- **Loading States**: Whenever an asynchronous action is triggered via a button, disable the button and show a `Spinner` (from `components/ui/spinner`) to provide visual feedback.

## 4. UI Components
- Rely on Shadcn UI (`components/ui`) for base components (buttons, inputs, spinners) before creating custom variants from scratch.
- Ensure all interactive elements follow accessibility best practices, including proper `aria-labels` and visual focus states.

## 5. File Architecture
- **Client vs Server Components**: By default, keep components as server components. Only use `"use client"` when interactivity (hooks, state, event listeners) is explicitly required.
- **Code Cleanliness**: Keep Page components (`page.tsx`) focused on layout and orchestration. Extract complex business logic into custom hooks or utility functions in the `lib/` directory.
