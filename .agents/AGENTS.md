<!-- # Project Architecture & Guidelines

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

## 6. Windows Terminal Execution
- **PowerShell Command Chaining**: When executing commands in the integrated terminal (which uses Windows PowerShell), do NOT use `&&` to chain commands (as it is not supported in older PowerShell versions). Always use `;` as the statement separator instead (e.g. `git add . ; git commit -m "msg" ; git push`).

---

# Figma MCP Integration Rules

## Overview

These rules define how to translate Figma designs into production-ready code for this LMS project. All Figma-driven implementations must follow these conventions to ensure consistency with the existing codebase.

## Tech Stack

- **Framework**: Next.js 16.2.9 (App Router)
- **UI Library**: React 19.2.4
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 with CSS Variables (oklch color system)
- **Component System**: Shadcn UI (base-nova style) + Custom Components
- **Icons**: Lucide React (primary) + Custom SVGs in `public/icons/`
- **Fonts**: Bricolage Grotesque (headings), Manrope (body), Geist Sans/Mono
- **Component Variants**: class-variance-authority (CVA)
- **State Management**: Zustand
- **Form Handling**: react-hook-form + Zod validation
- **Utilities**: clsx + tailwind-merge (cn helper)

## Required Implementation Flow

**IMPORTANT: Follow these steps in order for every Figma implementation. Do not skip steps.**

### Step 1: Fetch Design Context
Run `get_design_context` to fetch the structured representation of the Figma node(s). This provides layout, typography, colors, spacing, and component structure.

### Step 2: Handle Large Designs
If the response is too large or truncated:
- Run `get_metadata` to get the high-level node map
- Re-fetch only the required node(s) with `get_design_context`

### Step 3: Capture Visual Reference
Run `get_screenshot` for a visual reference of the exact design variant being implemented. This is critical for validation.

### Step 4: Download Assets
Download any required assets (images, icons, illustrations) from the Figma MCP server's assets endpoint.

### Step 5: Implement with Project Conventions
Translate the design into code following all project conventions detailed below.

### Step 6: Validate
Compare the implemented UI against the Figma screenshot for 1:1 visual parity in both look and behavior before marking complete.

## Component Organization

### Directory Structure

```
src/
├── components/
│   ├── ui/              # Shadcn UI base components (buttons, inputs, cards, etc.)
│   ├── dashboard/       # Dashboard-specific components
│   └── [Feature].tsx    # Top-level feature components (Hero, Navbar, FAQ, etc.)
├── app/
│   ├── (auth)/         # Auth-related pages (login, signup, etc.)
│   └── [routes]/       # App routes using Next.js App Router
├── lib/
│   └── utils.ts        # Utility functions (cn helper, etc.)
└── data/               # Static data and constants
```

### Component Placement Rules

- **IMPORTANT**: Place new UI primitives (buttons, inputs, modals) in `src/components/ui/`
- **IMPORTANT**: Place feature components (Hero, Footer, CourseCard) in `src/components/`
- **IMPORTANT**: Place dashboard-specific components in `src/components/dashboard/`
- Page components go in `src/app/[route]/page.tsx`

### Naming Conventions

- **Components**: PascalCase (e.g., `Hero.tsx`, `CourseCard.tsx`, `Button.tsx`)
- **Files**: Match component name exactly
- **Export**: Use named exports for feature components, default exports are acceptable for page components

## Styling Rules

### Tailwind CSS Conventions

- **IMPORTANT**: Use Tailwind v4 utility classes for all styling
- **IMPORTANT**: Never hardcode hex or rgb colors - always use CSS variables from `globals.css`
- **IMPORTANT**: Use semantic color tokens: `bg-primary`, `text-foreground`, `border-border`, etc.
- **IMPORTANT**: For custom colors, use the oklch format defined in `globals.css` `:root` and `.dark` themes

### Color System

```css
/* Use these semantic tokens instead of hardcoded colors */
bg-background, bg-foreground, bg-card, bg-popover
bg-primary, bg-secondary, bg-muted, bg-accent, bg-destructive
text-primary, text-secondary, text-muted-foreground, text-accent-foreground
border-border, border-input, border-ring
```

**IMPORTANT**: If Figma shows a color that doesn't match existing tokens, map it to the closest semantic token or add a new token to `globals.css`.

### Typography Rules

- **Headings**: Use `font-bricolage` (Bricolage Grotesque)
- **Body Text**: Use `font-manrope` (Manrope) or default `font-sans` (Geist Sans)
- **Code/Mono**: Use `font-mono` (Geist Mono)
- **IMPORTANT**: Never use inline font-family variables like `font-[family-name:var(--font-geist-sans)]`
- Use Tailwind's text size utilities: `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, etc.

### Spacing & Layout

- Use Tailwind's spacing scale: `p-4`, `m-6`, `gap-2`, etc.
- For radius, use the custom radius scale: `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-4xl`
- Maximum content width: `max-w-7xl` (1280px) for main containers
- Responsive breakpoints: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`

### Component Styling Pattern

When creating variants (buttons, cards, etc.), use `class-variance-authority` (CVA):

```typescript
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const componentVariants = cva(
  "base-classes-here",
  {
    variants: {
      variant: {
        default: "...",
        outline: "...",
      },
      size: {
        default: "...",
        sm: "...",
        lg: "...",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
```

## Asset Handling

### SVG Icons

- **IMPORTANT**: Never hardcode SVGs inline in components
- **IMPORTANT**: Extract all SVG code into dedicated `.svg` files in `public/icons/`
- Import using Next.js `<Image />` component or standard `<img>` tag
- For interactive icons, use Lucide React library when possible

### Images

- **IMPORTANT**: If Figma MCP server returns a localhost source for an image, use that source directly
- **IMPORTANT**: DO NOT create placeholders if a localhost source is provided
- Store downloaded images in `public/assets/`
- Use Next.js `<Image />` component with proper width/height attributes
- Add `loading="eager"` for above-the-fold images, `loading="lazy"` for below-the-fold
- Always include descriptive `alt` text for accessibility

### Icon Library

- Primary: Lucide React (`lucide-react` package)
- **IMPORTANT**: DO NOT import or add new icon packages
- If an icon isn't available in Lucide, extract it as SVG to `public/icons/`

## Component Architecture

### Client vs Server Components

- **Default**: Server components (no `"use client"` directive)
- **Use `"use client"` when**:
  - Using React hooks (`useState`, `useEffect`, `useRef`, etc.)
  - Using event handlers (`onClick`, `onChange`, etc.)
  - Using browser APIs (localStorage, window, document)
  - Using Zustand stores
  - Using third-party client-only libraries

### Component Props Pattern

```typescript
interface ComponentProps {
  // Use clear, descriptive prop names
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "default" | "lg"
  className?: string // Always accept className for composition
  children?: React.ReactNode
  // Add data-testid for testing
  "data-testid"?: string
}
```

### Composition with cn Helper

**IMPORTANT**: Always use the `cn` utility from `@/lib/utils` to merge class names:

```typescript
import { cn } from "@/lib/utils"

<div className={cn("base-classes", className)} />
```

## Interactive Elements

### Buttons

- **IMPORTANT**: Use `<Button />` from `@/components/ui/button` as the foundation
- Extend with custom styles using the `className` prop
- For loading states, disable button and show `<Spinner />` from `@/components/ui/spinner`
- Always add proper `type` attribute: `type="button"`, `type="submit"`, or `type="reset"`

### Forms

- **IMPORTANT**: Use `react-hook-form` for all forms
- **IMPORTANT**: Use Zod for validation schemas
- Define schemas in `src/lib/form-validation.ts` or near the form component
- Use Shadcn UI form components: `<Input />`, `<Label />`, `<Textarea />`
- Show validation errors inline below the field

### State Management

- **Local State**: `useState` for component-level state
- **Global State**: Zustand stores in `src/stores/` or `src/app/stores/`
- **Form State**: `react-hook-form`
- **Server State**: Next.js Server Components and Server Actions

## Accessibility Rules

- **IMPORTANT**: All interactive elements must have proper ARIA labels
- Use semantic HTML elements (`<button>`, `<nav>`, `<main>`, `<article>`, etc.)
- Ensure keyboard navigation works for all interactions
- Add focus states: `focus-visible:ring-2 focus-visible:ring-ring`
- Images must have descriptive `alt` text
- Use proper heading hierarchy (`h1` → `h2` → `h3`)

## Design Token Mapping

### From Figma to Code

When implementing Figma designs, map design values as follows:

| Figma Value | Code Implementation |
|-------------|---------------------|
| Primary color | `bg-primary` or `text-primary` |
| Secondary color | `bg-secondary` or `text-secondary` |
| Background | `bg-background` |
| Text color | `text-foreground` |
| Muted text | `text-muted-foreground` |
| Borders | `border-border` |
| Rounded corners | `rounded-lg` (or appropriate scale) |
| Shadows | Use Tailwind shadow utilities |

### Custom Values

If Figma shows values not in the existing system:
1. Check if it's a one-off design - if so, document it as a deviation
2. If it's reusable, add it to `globals.css` as a CSS variable
3. Update the `@theme` block to include the new token
4. Use the new token in components

## Performance & Best Practices

- Use `priority` prop on `<Image />` for LCP images
- Lazy load below-the-fold content
- Keep bundle size small - don't import entire libraries for single functions
- Memoize expensive computations with `useMemo`
- Use `React.memo` sparingly and only for proven performance bottlenecks
- Extract reusable logic to custom hooks in `src/hooks/`

## Testing & Validation

- Add `data-testid` attributes to key interactive elements
- Follow the naming pattern: `data-testid="component-purpose"` (e.g., `data-testid="hero-cta"`)
- Test all interactive states (hover, focus, active, disabled)
- Verify responsive behavior at all breakpoints
- Compare final implementation against Figma screenshot

## Example Implementation

Here's how a Figma button should be implemented:

```typescript
// src/components/ui/custom-button.tsx
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CustomButtonProps {
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
  "data-testid"?: string;
}

export const CustomButton = ({
  onClick,
  className,
  children,
  "data-testid": testId,
}: CustomButtonProps) => {
  return (
    <Button
      type="button"
      onClick={onClick}
      data-testid={testId}
      className={cn(
        "group relative flex h-[52px] items-center justify-between gap-4",
        "overflow-hidden rounded-[50px] border border-primary bg-primary",
        "pl-6 pr-1.5 text-base font-medium text-primary-foreground",
        "transition-colors duration-500 hover:text-primary",
        className
      )}
    >
      <span className="pointer-events-none absolute inset-y-[5px] right-[6px] w-[40px] rounded-full bg-background transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-12px)]" />
      <span className="relative z-10">{children}</span>
      <div className="relative z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full">
        <Image
          src="/icons/arrow.svg"
          alt=""
          width={40}
          height={40}
          className="block"
          aria-hidden="true"
        />
      </div>
    </Button>
  );
};
```

## Common Patterns

### Sections with Background Images

```typescript
<section className="relative w-full overflow-hidden">
  <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] z-0">
    <Image
      src="/assets/background.png"
      alt=""
      width={1280}
      height={480}
      aria-hidden="true"
      className="w-full object-cover opacity-50"
    />
  </div>
  <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* Content */}
  </div>
</section>
```

### Responsive Typography

```typescript
<h1 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[64px] font-bold leading-[1.1] tracking-[-1.5px] font-bricolage">
  Heading Text
</h1>
```

### Cards with Hover Effects

```typescript
<div className="group rounded-lg border border-border bg-card p-6 transition-all hover:shadow-lg">
  {/* Card content */}
</div>
```

## Troubleshooting

### Issue: Colors don't match Figma
**Solution**: Verify you're using CSS variables from `globals.css`, not hardcoded values. Check both light and dark mode values.

### Issue: Fonts look different
**Solution**: Ensure you're using `font-bricolage` or `font-manrope` classes, not inline font variables.

### Issue: Layout breaks at certain breakpoints
**Solution**: Test all Tailwind breakpoints (`sm:`, `md:`, `lg:`, `xl:`, `2xl:`) and adjust responsive classes.

### Issue: Icons not displaying
**Solution**: Verify SVGs are in `public/icons/` and paths are correct. Use `<Image />` component with absolute paths starting with `/`.

## Summary

When implementing Figma designs for this LMS project:

1. ✅ Fetch design context and screenshot from Figma MCP
2. ✅ Use Shadcn UI components from `src/components/ui/` as foundation
3. ✅ Apply Tailwind CSS with semantic color tokens (no hardcoded colors)
4. ✅ Use `font-bricolage` for headings, `font-manrope` for body
5. ✅ Extract SVGs to `public/icons/`, store images in `public/assets/`
6. ✅ Use CVA for component variants
7. ✅ Add `className` prop for composition
8. ✅ Use server components by default, `"use client"` only when needed
9. ✅ Add proper accessibility attributes and ARIA labels
10. ✅ Validate against Figma screenshot before completion

These rules ensure every Figma implementation integrates seamlessly with the existing codebase while maintaining consistency, accessibility, and performance. -->
