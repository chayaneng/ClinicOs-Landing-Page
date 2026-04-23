# ClinicOS Landing Page - AI Coding Guidelines

## Project Overview
This is a single-page React landing page for ClinicOS, built with Vite, TypeScript, Tailwind CSS, and ShadCN UI. The app consists of one large `App.tsx` component with multiple inline sub-components for sections like hero, features, testimonials, and pricing.

## Architecture Patterns
- **Single-page app**: All content in `src/app/App.tsx` with inline component definitions
- **Animation-driven**: Heavy use of `motion/react` for auto-playing carousels and transitions
- **Figma integration**: Custom Vite plugin resolves `figma:asset/` imports to `src/assets/`
- **Static site**: No backend, pure client-side React

## Key Conventions
- **UI Components**: Use ShadCN components from `src/app/components/ui/` with `cva` for variants (e.g., `buttonVariants`)
- **Styling**: Mix Tailwind classes with inline styles; use `cn()` utility for class merging
- **Icons**: Import from `lucide-react` (e.g., `import { CheckCircle2 } from 'lucide-react'`)
- **Animations**: Use `motion.div` with `initial`, `animate`, `whileInView` props; auto-play with `useEffect` + `setInterval`
- **Color Scheme**: Custom CSS variables in `src/styles/theme.css`; primary blue `#2F80ED`, success green `#27AE60`

## Development Workflow
- **Start dev server**: `npm run dev` (Vite dev server)
- **Build for production**: `npm run build` (Vite build)
- **No tests**: Project lacks test setup; focus on visual/manual testing

## Component Patterns
- **Inline components**: Define sub-components at bottom of `App.tsx` (e.g., `WorkflowStep`, `FeatureCard`)
- **Props structure**: Pass `icon` as component (e.g., `{ icon: Icon, label: string }`)
- **Motion variants**: Use `whileInView` for scroll-triggered animations, `AnimatePresence` for conditional rendering
- **State management**: Local `useState` for UI state (e.g., active carousel step, FAQ open state)

## Examples
- **Button with icon**: `<Button><CheckCircle2 className="w-4 h-4" /> Click me</Button>`
- **Animated card**: `<motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>`
- **Conditional animation**: `<AnimatePresence>{active && <motion.div exit={{ opacity: 0 }}>...</motion.div>}</AnimatePresence>`

## File Structure Reference
- `src/app/App.tsx`: Main component with all sections and inline sub-components
- `src/app/components/ui/`: ShadCN UI library components
- `src/styles/`: CSS imports and theme variables
- `vite.config.ts`: Custom Figma asset resolver plugin</content>
<parameter name="filePath">e:\ClinicOS\ClinicOs-landing-page\.github\copilot-instructions.md