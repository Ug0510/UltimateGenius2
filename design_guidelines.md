# Ultimate Genius - Design Guidelines

## Design Approach

**Dual-World Theme System**: Two complete visual identities sharing identical functionality and layout structure but with radically different aesthetics. Gaming Zone for immersive, achievement-driven learning; Professional Mode for focused, corporate productivity.

**Selected Reference Approach**: 
- Gaming Zone inspired by: Discord (community feel), Duolingo (gamification), Steam (gaming UI patterns)
- Professional Mode inspired by: Linear (clean productivity), Notion (information hierarchy), Stripe (professional restraint)

---

## Core Design Principles

### Typography System

**Gaming Zone:**
- Headings: Bold, slightly condensed sans-serif with subtle tech-inspired letter spacing
- Body: Rounded, friendly sans-serif for readability
- Accents: Monospace for stats, timers, code snippets
- Size scale: Larger, more dramatic jumps (text-sm, text-lg, text-3xl, text-5xl)

**Professional Mode:**
- Headings: Clean geometric sans-serif, professional weight hierarchy
- Body: System-optimized sans-serif (Inter, SF Pro style)
- Accents: Refined monospace for technical content
- Size scale: Subtle, refined progression (text-sm, text-base, text-lg, text-2xl, text-4xl)

### Layout & Spacing System

**Consistent Spacing Units**: 2, 4, 6, 8, 12, 16, 24 (Tailwind units)
- Micro spacing: 2, 4 (within components)
- Component padding: 6, 8
- Section spacing: 12, 16, 24
- Page margins: 8, 12, 16

**Grid Strategy:**
- Mobile: Single column (grid-cols-1)
- Tablet: 2 columns for cards/tasks (md:grid-cols-2)
- Desktop: Max 3 columns for dense data (lg:grid-cols-3)
- Dashboard widgets: Asymmetric grid layouts

---

## Component Library by Theme

### Navigation

**Gaming Zone:**
- Bottom tab bar (mobile) with glowing active indicators
- Sidebar navigation (desktop) with expandable sections
- Floating action button: Prominent circular button with pulse animation
- Tab icons: Filled, bold, game-inspired

**Professional Mode:**
- Clean bottom navigation with subtle active underline
- Minimal sidebar with icon + label
- Floating action button: Understated with subtle shadow
- Tab icons: Outline style, minimalist

### Dashboard Components

**Gaming Zone:**
- Streak Counter: Large animated number with flame/lightning iconography
- Progress Rings: Thick, glowing circular progress with particle effects
- Task Cards: Elevated cards with gradient borders, rounded-xl corners
- Badges: Achievement-style with metallic sheen effects
- Motivation Cards: Full-width banners with dynamic backgrounds

**Professional Mode:**
- Streak Counter: Clean numerical display with simple calendar icon
- Progress Rings: Thin, precise circular charts with percentage labels
- Task Cards: Flat, bordered cards with rounded-lg corners
- Badges: Minimal pill-shaped tags
- Motivation Cards: Subtle quote blocks with side accent

### Task & Learning Cards

**Gaming Zone:**
- Swipeable card deck: Stacked perspective effect showing depth
- Card elevation: Strong shadows (shadow-xl) with hover lift
- Interactive elements: Bouncy animations on interaction
- Timer: Large, pulsing countdown with progress bar
- Completion: Explosive success animation with confetti
- Borders: Thick (border-4) with gradient effects

**Professional Mode:**
- Swipeable cards: Clean slide transitions
- Card elevation: Subtle shadows (shadow-md)
- Interactive elements: Smooth fade transitions
- Timer: Clean digital display
- Completion: Checkmark with subtle scale animation
- Borders: Thin (border) with solid treatment

### Quiz Interface

**Gaming Zone:**
- Question cards: Full-screen immersive experience
- Answer options: Large touch targets with game-button styling
- Feedback: Immediate visual burst (correct) or shake (incorrect)
- Progress: XP bar style with level indicators
- Results screen: Victory screen with stats breakdown and share cards

**Professional Mode:**
- Question cards: Centered content with breathing room
- Answer options: Clean list with radio/checkbox indicators
- Feedback: Subtle highlight with explanation reveal
- Progress: Linear progress bar with question counter
- Results screen: Statistical summary with action buttons

### LeetCode Tracker

**Gaming Zone:**
- Submission cards: Gaming achievement card style
- Difficulty badges: Prominent color-coded with icons
- Confidence meter: Visual bar with emoji indicators
- Filter chips: Chunky, toggleable game-UI buttons
- Detail view: Immersive full-screen with stats layout

**Professional Mode:**
- Submission cards: Data table rows or minimal list items
- Difficulty badges: Small, professional tags
- Confidence meter: Discrete 5-star rating
- Filter chips: Clean dropdown or pill filters
- Detail view: Side panel or modal with structured fields

### Analytics & Insights

**Gaming Zone:**
- Heatmap calendar: Bold, high-contrast grid with glow effects
- Charts: Dynamic, animated with gaming aesthetics
- Weak topics: Warning badges with alert styling
- Stats: Large numbers with animated counters
- Weekly summary: Scrollable timeline with milestone markers

**Professional Mode:**
- Heatmap calendar: GitHub-style contribution graph
- Charts: Clean line/bar charts with subtle animations
- Weak topics: Tagged list with percentage indicators
- Stats: Compact KPI cards in grid
- Weekly summary: Table or structured list view

### Forms & Inputs

**Gaming Zone:**
- Input fields: Thick borders (border-2), rounded-lg, with focus glow
- Buttons: Chunky with rounded-xl, uppercase labels
- Toggles: Large switches with on/off states
- Dropdowns: Game-menu style with hover highlights
- Text areas: Bordered boxes with character counters

**Professional Mode:**
- Input fields: Thin borders, rounded-md, subtle focus ring
- Buttons: Medium padding, rounded-lg, sentence case
- Toggles: Minimal iOS-style switches
- Dropdowns: Clean select with chevron indicator
- Text areas: Minimal with floating labels

### Learning Feed

**Gaming Zone:**
- Feed cards: Varied heights with dramatic imagery
- Card types: Visually distinct with icon badges
- Interactions: Swipe gestures with haptic-style feedback
- Infinite scroll: Loading animation with progress indicator

**Professional Mode:**
- Feed cards: Uniform height, list-based layout
- Card types: Subtle icon differentiation
- Interactions: Click-based with smooth transitions
- Pagination: Clean numbered or "Load more" button

---

## Layout Specifications

### Onboarding Flow
- Full-screen slides with centered content (max-w-2xl)
- Progress indicator: Dots (Gaming) vs. Step counter (Professional)
- Navigation: Back/Next buttons at bottom, skip option top-right
- Spacing: Generous vertical padding (py-12 to py-16)

### Main App Structure
- Max content width: max-w-7xl for dashboard
- Card grids: gap-6 for breathing room
- Section headers: mb-8 for clear separation
- Mobile padding: px-4, Desktop: px-8 to px-12

### Modal & Overlays
- Gaming Zone: Full-screen takeovers with backdrop blur
- Professional Mode: Centered modals (max-w-lg to max-w-2xl) with shadow-2xl

---

## Animations & Interactions

**Gaming Zone:**
- Use spring-based animations for playful feel
- Micro-interactions on all clickable elements
- Celebration animations on achievements
- Particle effects for milestones

**Professional Mode:**
- Ease-in-out transitions (200-300ms)
- Minimal hover states (slight opacity or border change)
- No decorative animations
- Focus on functional feedback only

---

## Images & Iconography

**Hero Section**: Not applicable - this is a dashboard app, no marketing landing page

**Icons Throughout App:**
- Use Heroicons for consistent set
- Gaming Zone: Filled/solid icons with occasional glow
- Professional Mode: Outline icons exclusively

**Illustrations:**
- Empty states: Custom illustrations fitting theme personality
- Gaming Zone: Playful character-based or abstract tech illustrations
- Professional Mode: Simple line art or abstract geometric shapes

**Avatar & Profile:**
- Gaming Zone: Hexagonal or circular with thick borders, optional animated frames
- Professional Mode: Simple circular with thin border

---

## Theme Transition

- Theme switcher in Settings: Toggle switch with preview icons
- Transition: 300ms crossfade between theme styles
- Persistence: Save preference to user profile
- All components must support both themes without layout shift