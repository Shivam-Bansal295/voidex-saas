# Voidex — Scroll Animation Upgrades

## What Changed

### Hero Section (`Hero.tsx`)
- **Line chart** now draws from left→right with a path animation when the component loads
- **Data points** pop in with a spring/bounce effect after the line finishes drawing
- **Live endpoint dot** pulses with a ripple/ring animation
- **Stat cards** stagger-fade in from below on mount
- **Donut chart** arcs animate in on scroll

### Dashboard Showcase (`DashboardShowcase.tsx`)
- **Bar chart (Analytics tab)**: bars grow upward from the baseline, staggered one-by-one, triggered when scrolled into view
- **Line chart (Analytics tab)**: path draws left→right when in view, dots pop in after
- **Automation nodes**: stagger-slide in from below when tab is activated
- **Integration cards**: scale + fade in with stagger when tab is active
- **Agent rows**: slide in from the right
- **Feature buttons**: subtle `whileHover` slide-right effect

### Features Grid (`Features.tsx`)
- **Each card** has a mini sparkline SVG at the bottom — the line draws when scrolled into view
- **Stat strip** at the bottom has animated progress bars that fill left→right on scroll

## How the Scroll Trigger Works

All animations use Framer Motion's `useInView` hook:

```tsx
const ref = useRef(null);
const inView = useInView(ref, { once: true, margin: "-60px" });

<motion.path
  animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
  transition={{ duration: 1.4, ease: "easeInOut" }}
/>
```

`once: true` means the animation fires once and stays — good for graphs where re-triggering would look odd.
`margin: "-60px"` means it fires when the element is 60px inside the viewport.

## Drop-In Instructions

Replace your current component files with these three:
- `src/components/Hero.tsx`
- `src/components/DashboardShowcase.tsx`
- `src/components/Features.tsx`

No new dependencies — everything uses `motion/react` which is already installed.
