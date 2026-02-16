# CLASH OF CODERS — Design System & Developer Guide

## Project Overview
Modern, developer-friendly UI for CLASH OF CODERS competitive coding platform.
Built with React (JSX) + Tailwind CSS v3 for easy conversion and deployment.

---

## Color Palette

### Primary Colors
```css
--gold: #ffd700           /* Gold (titles, accents) */
--dark-overlay: #00000099  /* Dark overlay (60% opacity) */
--deep-slate: #0F172A      /* Dark text, backgrounds */
```

### Accent Colors
```css
--blue: #3B82F6            /* Primary CTA, links */
--orange: #F97316          /* Secondary CTA, accents */
--cyan: #06B6D4            /* Tertiary accents */
```

### Arena Theme Colors
```css
--volcanic-fire: #FF6B35   /* Orange-red */
--frost-ice: #7AD7FF       /* Cyan-blue */
--jungle-green: #2ECC71    /* Green */
--arcane-purple: #8B5CF6   /* Mystic purple */
--cyber-steel: #06B6D4     /* Teal */
```

### Backgrounds
```css
--light-bg: #F8FAFC        /* Primary light background */
--white: #ffffff           /* Card backgrounds */
```

---

## Typography

### Font Family
```css
font-family: 'Poppins', 'Inter', ui-sans-serif, system-ui, sans-serif;
```

### Font Weights
- Regular: 400 (body text)
- Medium: 500 (labels)
- Semibold: 600 (subheadings)
- Bold: 700 (headings)
- Extrabold: 800 (large titles)
- Black: 900 (hero titles)

### Type Scale
```css
text-xs: 0.75rem    /* 12px */
text-sm: 0.875rem   /* 14px */
text-base: 1rem     /* 16px */
text-lg: 1.125rem   /* 18px */
text-xl: 1.25rem    /* 20px */
text-2xl: 1.5rem    /* 24px */
text-3xl: 1.875rem  /* 30px */
text-4xl: 2.25rem   /* 36px */
text-5xl: 3rem      /* 48px */
text-6xl: 3.75rem   /* 60px */
text-8xl: 6rem      /* 96px */
```

---

## Spacing & Border Radius

### Spacing Scale
```css
px-4: 1rem      /* 16px */
px-6: 1.5rem    /* 24px */
px-8: 2rem      /* 32px */
px-10: 2.5rem   /* 40px */
px-12: 3rem     /* 48px */

py-3: 0.75rem   /* 12px */
py-4: 1rem      /* 16px */
py-5: 1.25rem   /* 20px */
```

### Border Radius
```css
rounded-xl: 12px         /* Small cards */
rounded-2xl: 16px        /* Buttons, nav */
rounded-[20px]: 20px     /* Medium cards */
rounded-[24px]: 24px     /* Large cards */
rounded-full: 9999px     /* Pills, badges */
```

---

## Components Library

### NavBar
**Tailwind Classes:**
```jsx
// Container
className="sticky top-0 z-50 px-8 py-4"
style={{ backdropFilter: 'blur(6px)' }}

// Inner wrapper
className="max-w-7xl mx-auto bg-white/80 rounded-2xl px-6 py-3 shadow-lg border border-white/20"
```

**Notes:**
- Glassmorphism effect with backdrop-filter: blur(6px)
- Semi-transparent white background (bg-white/80)
- Border with 20% white opacity

---

### CTAButton (Primary)
**Tailwind Classes:**
```jsx
className="px-8 py-4 text-lg font-bold text-white rounded-2xl shadow-lg"
style={{ 
  background: 'linear-gradient(to right, #3B82F6, #F97316)' 
}}
```

**Hover State:**
```jsx
whileHover={{ scale: 1.03 }}
// Add glow shadow on hover
```

**Notes:**
- Blue to orange gradient
- Framer Motion scale animation
- Glow effect on hover (blur + gradient shadow)

---

### CTAButton (Themed)
**Tailwind Classes:**
```jsx
className="px-8 py-4 text-lg font-bold text-white rounded-2xl shadow-lg"
style={{ backgroundColor: themeColor }}
```

**Variants by Arena:**
- Volcanic: #FF6B35
- Frost: #7AD7FF
- Jungle: #2ECC71
- Arcane: #8B5CF6
- Cyber: #06B6D4

---

### ArenaCard
**Layout:**
- Grid: `grid md:grid-cols-2 gap-16 items-center`
- Alternating alignment (left/right)

**Spline Container:**
```jsx
className="rounded-[24px] overflow-hidden shadow-2xl h-[420px]"
// Contains Spline 3D scene
```

**Content Section:**
```jsx
<div className="space-y-6">
  <div className="px-4 py-2 rounded-full text-sm font-bold">
    {difficulty}
  </div>
  <h2 className="text-5xl font-black">{title}</h2>
  <p className="text-xl">{description}</p>
  <button className="px-8 py-4 rounded-2xl font-bold">
    View Arena
  </button>
</div>
```

---

### ProfileCard (Team Leader)
**Structure:**
```jsx
<div className="bg-white rounded-[20px] shadow-xl p-8">
  {/* Crown icon (animated) */}
  <Crown className="w-12 h-12 text-[#ffd700] fill-[#ffd700]" />
  
  {/* Circular image */}
  <div className="rounded-full w-32 h-32 ring-4 ring-offset-4" />
  
  {/* Team name */}
  <h3 className="text-2xl font-bold">{teamName}</h3>
  
  {/* Ruling badge */}
  <div className="px-6 py-3 rounded-full font-bold">
    Currently Ruling
  </div>
</div>
```

---

### LeaderboardCard
**Entry Structure:**
```jsx
<div className="flex items-center justify-between p-4 rounded-xl">
  <div className="flex items-center gap-4">
    <div className="w-8 h-8 rounded-full font-bold">
      {rank}
    </div>
    <span className="font-bold">{teamName}</span>
  </div>
  <span className="text-sm font-mono">{score}</span>
</div>
```

**Rank #1 Styling:**
```jsx
// Gold background with white text
style={{ backgroundColor: arenaThemeColor }}
className="text-white"
```

---

## Animations

### Framer Motion - Page Transitions
```jsx
// Exit animation
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
exit={{ opacity: 0, y: -20 }}
transition={{ duration: 0.35, ease: 'easeOut' }}
```

**Timing:**
- Duration: 0.35s (350ms)
- Easing: ease-out
- Delay before navigation: 350ms

---

### Warrior Animations
```jsx
animate={{
  x: [0, 12, 0],           // translateX ±12px
  scale: [1, 1.02, 0.98, 1] // scale 0.98–1.02
}}
transition={{
  duration: 1.2,            // 1.2s loop
  repeat: Infinity,
  ease: 'easeInOut'
}}
```

**Notes:**
- Left warrior moves right (+12px)
- Right warrior moves left (-12px)
- Breathing scale effect
- Infinite loop

---

### Spline Scene Animations
```css
@keyframes float {
  0%, 100% { 
    transform: translateY(0px) rotateY(0deg); 
  }
  50% { 
    transform: translateY(-8px) rotateY(6deg); 
  }
}
```

**Specs:**
- Y-axis bobbing: ±8px
- RotateY: ±6deg
- Duration: 3-4s
- Easing: ease-in-out
- Infinite loop

---

### Button Hover States
```jsx
whileHover={{ scale: 1.03 }}
whileTap={{ scale: 0.98 }}
transition={{ duration: 0.3 }}
```

**Shadow intensification:**
```css
shadow-lg → shadow-xl (on hover)
```

**Glow effect:**
```jsx
// Blur layer with gradient background
className="blur-xl"
style={{ background: 'linear-gradient(to right, #3B82F6, #F97316)' }}
```

---

## 3D Integration (Spline)

### Installation
```bash
npm install @splinetool/react-spline
```

### Usage
```jsx
import Spline from '@splinetool/react-spline';

<div className="h-96 md:h-[420px]">
  <Spline scene="SPLINE_SCENE_URL_HERE" />
</div>
```

### Optimization Guidelines
1. **Low-poly models** - Keep polygon count under 10k
2. **Baked lighting** - Pre-render shadows and lighting
3. **LOD (Level of Detail)** - Multiple quality levels
4. **Compressed textures** - Use WebP or optimized PNG
5. **Animation** - Y-axis float + subtle rotation

### Placeholder Locations
- **Home Page:** Background warriors (small scenes, tiled)
- **Arena Page:** Each ArenaCard has one 16:9 Spline scene
- **Background:** 3D_WARRIORS_SCENE (low opacity, non-interactive)

---

## Video Background

### Implementation
```jsx
<video 
  autoPlay 
  loop 
  muted 
  playsInline 
  className="absolute inset-0 w-full h-full object-cover"
>
  <source src="VIDEO_BG_URL_HERE" type="video/mp4" />
</video>

{/* Dark overlay for readability */}
<div className="absolute inset-0 bg-gradient-to-b from-[#00000099] via-[#000000cc] to-[#00000099]" />
```

**Overlay gradient:**
- Top: 60% black (#00000099)
- Middle: 80% black (#000000cc)
- Bottom: 60% black (#00000099)

**Fallback image:**
- Use ImageWithFallback component if video fails to load

---

## Glassmorphism Effect

### CSS Properties
```css
backdrop-filter: blur(6px);
-webkit-backdrop-filter: blur(6px);
background: rgba(255, 255, 255, 0.8);
border: 1px solid rgba(255, 255, 255, 0.2);
```

### Tailwind Implementation
```jsx
className="bg-white/80 border border-white/20"
style={{ backdropFilter: 'blur(6px)' }}
```

**Use cases:**
- NavBar
- Floating cards
- Modal overlays

---

## Accessibility

### Keyboard Navigation
- All CTAs are keyboard focusable
- Tab order follows visual hierarchy
- Focus states visible (outline-ring)

### ARIA Labels
```jsx
<button aria-label="Enter the Arena">
  Enter the Arena
</button>

<a 
  href="..." 
  target="_blank" 
  rel="noopener noreferrer"
  aria-label="View String Challenge Arena"
>
  View Arena
</a>
```

### Color Contrast
- Text on dark backgrounds: White (#ffffff)
- Text on light backgrounds: Deep slate (#0F172A)
- Minimum contrast ratio: 4.5:1 (WCAG AA)

### High Contrast Annotations
```jsx
// Dark overlay ensures text readability
className="bg-gradient-to-b from-[#00000099] to-[#00000099]"
```

---

## Responsive Breakpoints

### Tailwind Breakpoints
```css
sm: 640px   /* Small devices */
md: 768px   /* Medium devices (tablets) */
lg: 1024px  /* Large devices (desktops) */
xl: 1280px  /* Extra large screens */
2xl: 1536px /* Ultra wide screens */
```

### Usage Examples
```jsx
// Mobile-first approach
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
className="text-4xl md:text-6xl lg:text-8xl"
className="px-4 md:px-8 lg:px-12"
```

### Layout Patterns
- **Home:** Full-screen hero (mobile + desktop)
- **Arena:** Stacked on mobile, alternating 2-col on desktop
- **Arena Detail:** Stacked on mobile, 3-col grid on lg+

---

## File Structure

```
src/
├── app/
│   ├── components/
│   │   ├── NavBar.tsx              // Glassmorphism nav
│   │   ├── CTAButton.tsx           // Primary/themed buttons
│   │   ├── ArenaCard.tsx           // Arena section component
│   │   ├── PageTransition.tsx      // Framer Motion wrapper
│   │   ├── WarriorAnimation.tsx    // Animated emoji/3D warriors
│   │   └── figma/
│   │       └── ImageWithFallback.tsx
│   ├── pages/
│   │   ├── Home.tsx                // Hero + video bg
│   │   ├── Arena.tsx               // 5 themed arenas
│   │   ├── ArenaDetail.tsx         // Arena detail view
│   │   ├── About.tsx               // Mission statement
│   │   ├── Rules.tsx               // Contest guidelines
│   │   └── Contact.tsx             // Contact info
│   ├── routes.ts                   // React Router config
│   └── App.tsx                     // RouterProvider
└── styles/
    ├── fonts.css                   // Poppins import
    ├── tailwind.css                // Tailwind config
    └── theme.css                   // Color tokens
```

---

## Code Guidelines

### React + Tailwind
- Use **JSX** (not TSX)
- Functional components only
- Tailwind utility classes inline
- Custom styles via `style` prop when needed

### State Management
- React hooks (useState, useEffect)
- No external state libraries needed
- Route params via react-router

### Routing
```jsx
import { RouterProvider } from 'react-router';
import { router } from './routes';

export default function App() {
  return <RouterProvider router={router} />;
}
```

### Animation Library
```jsx
import { motion } from 'motion/react';

<motion.div
  whileHover={{ scale: 1.03 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>
```

---

## Arena Themes Reference

### 1. Volcanic Fire Arena
- **ID:** `volcanic-fire`
- **Color:** `#FF6B35` (orange-red)
- **Difficulty:** MEDIUM
- **Description:** String manipulation challenges
- **Spline Scene:** Lava/volcano themed model

### 2. Frost Ice Realm
- **ID:** `frost-ice`
- **Color:** `#7AD7FF` (cyan-blue)
- **Difficulty:** HARD
- **Description:** Algorithmic challenges
- **Spline Scene:** Icy mountain/frozen landscape

### 3. Jungle Code Forest
- **ID:** `jungle-green`
- **Color:** `#2ECC71` (green)
- **Difficulty:** EASY
- **Description:** Recursive path exploration
- **Spline Scene:** Dense forest/jungle environment

### 4. Arcane Mystic Tower
- **ID:** `arcane-purple`
- **Color:** `#8B5CF6` (mystic purple)
- **Difficulty:** EXPERT
- **Description:** Data structures & patterns
- **Spline Scene:** Mystical tower/magical environment

### 5. Cyber Steel Nexus
- **ID:** `cyber-steel`
- **Color:** `#06B6D4` (teal)
- **Difficulty:** MEDIUM
- **Description:** Binary challenges
- **Spline Scene:** Futuristic cyber environment

---

## External Links

### HackerRank Integration
```jsx
<a 
  href="https://www.hackerrank.com" 
  target="_blank" 
  rel="noopener noreferrer"
>
  Attend Contest
</a>
```

**Security:**
- Always use `target="_blank"` for external links
- Always include `rel="noopener noreferrer"`

---

## Performance Optimization

### Image Loading
- Use ImageWithFallback component
- Lazy load images below fold
- Optimize image sizes (WebP format)

### Video Background
- Compress video (H.264 codec)
- Max resolution: 1080p
- File size target: < 5MB
- Fallback to static image on slow connections

### Spline Scenes
- Load on viewport intersection
- Defer non-critical 3D models
- Use loading placeholders

### Code Splitting
- React Router automatically code-splits routes
- Lazy load heavy components
- Use dynamic imports for 3D libraries

---

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile Safari: iOS 14+
- Chrome Mobile: Latest

**Fallbacks:**
- Video background → Static image
- Spline 3D → Placeholder with emoji/icon
- Glassmorphism → Solid semi-transparent bg

---

## Developer Checklist

- [ ] Install dependencies: `motion`, `react-router`, `lucide-react`
- [ ] Optional: Install `@splinetool/react-spline` for 3D scenes
- [ ] Replace `VIDEO_BG_URL_HERE` with actual video URL
- [ ] Replace `SPLINE_SCENE_URL_HERE` placeholders (5 arenas)
- [ ] Replace `3D_WARRIORS_SCENE` background placeholder
- [ ] Update HackerRank links with actual contest URLs
- [ ] Test all route transitions
- [ ] Test responsive layouts (mobile, tablet, desktop)
- [ ] Verify accessibility (keyboard nav, ARIA labels)
- [ ] Test performance (Lighthouse score)

---

## Deployment

### Build Command
```bash
npm run build
```

### Environment Variables
```env
VITE_API_URL=...           # Optional: Backend API
VITE_SPLINE_BASE_URL=...   # Optional: Spline CDN
```

### Hosting Recommendations
- **Vercel** (recommended for React apps)
- **Netlify**
- **Cloudflare Pages**

---

## Credits

**Design System:** CLASH OF CODERS  
**Framework:** React 18 + Tailwind CSS v4  
**Animation:** Motion (Framer Motion)  
**Icons:** Lucide React  
**3D:** Spline (optional)  
**Routing:** React Router v7  

---

*Last Updated: February 2026*
