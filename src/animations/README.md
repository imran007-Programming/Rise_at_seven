# Animations Documentation

This directory contains all animation hooks and handlers used throughout the Rise at Seven application.

## Animation Modules

### 1. Featured Animation (`featured_animation/`)
- **useFeaturedAnimation.ts** - Mobile featured work section animations
  - **What You See**: When hovering over featured work items on mobile, a ripple effect expands from the cursor position. The project title slides in from the left with a fade-in effect. The ripple creates a circular expanding wave that scales up smoothly.
  - Features: Ripple expansion, title slide-in, opacity transitions

### 2. Featured Work Animation (`featured_work_animation/`)
- **handlers.ts** - Desktop featured work section hover interactions
  - **handleEnter()**: When hovering over a featured work image, the cursor grows from a small point into a large circle with a bouncy animation. A ripple effect expands outward from the hover point. The project title on the left slides in from the left side with opacity fade.
  - **handleLeave()**: The cursor shrinks back down to nothing, the ripple shrinks and fades away, and the title slides back out.
  - **What You See**: Interactive hover experience where the cursor becomes a large circle, a wave ripple expands, and text animates in and out smoothly.

- **useCursorFollow.ts** - Custom cursor tracking
  - **What You See**: The custom cursor smoothly follows your mouse movement with a fluid trailing effect, staying 0.3 seconds behind your actual cursor position.

- **usePageScroll.ts** - Scroll-triggered featured work animations
  - **What You See**: As you scroll the page, the featured work images and text move and animate based on your scroll position, creating a parallax-like effect.

- **useSetupLayout.ts** - Initial layout calculations
  - **What You See**: Sets up the initial positions and sizes of all featured work items when the page loads.

- **useSmoothScroll.ts** - Smooth scrolling within featured work
  - **What You See**: The featured work carousel scrolls smoothly. When you scroll fast, the carousel speeds up (up to 5x faster), then smoothly returns to normal speed when you stop scrolling.

### 3. Hero Animation (`hero_animation/`)
- **heroAnimation.ts** - Hero section entrance animations
  - **What You See**: 
    - **Title Animation**: "We Create" and "Category Leaders" text lines fade in and slide up one after another with staggered timing.
    - **Badge Animation**: The "#1 Most recommended" badge fades in and slides up.
    - **Awards Row**: Award images and icons fade in and slide up together.
    - **Center Image**: A rounded image appears between "Category" and "Leaders", growing from 0 width to full width with opacity fade.
    - **Bottom Text**: Left and right text sections fade in and slide up at different times.
    - **SVG Morph**: The bottom overlay SVG path morphs from a flat line into a curved wave shape.
  - Features: Staggered animations, opacity fades, slide transitions, SVG morphing

### 4. Navbar Animation (`navbar_animation/`)
- **handlers.ts** - Navbar item interactions
  - **What You See**: When hovering over navbar items, they scale up slightly and change color smoothly.

- **useNavScroll.ts** - Navbar scroll behavior
  - **What You See**: The navbar slides up and disappears when you scroll down the page. When you scroll back up, it slides back down into view.

### 5. What's New Animation (`whats_new_animation/`)
- **useCursorMove.ts** - Custom cursor in What's New section
  - **What You See**: A custom cursor follows your mouse movement smoothly across the What's New section.

- **useMobileCarousel.ts** - Mobile carousel for posts
  - **What You See**: A carousel automatically rotates through posts every 4 seconds. You can swipe left/right on mobile to navigate. Progress bars at the bottom fill up as the carousel auto-advances to show which post is active.

- **usePostCardAnimation.ts** - Post card hover effects
  - **What You See**: When hovering over a post card, a ripple effect appears at your cursor and expands outward. The cursor grows with a bouncy animation.

## Animation Descriptions by Section

### Hero Section
- Text lines fade in and slide up one by one
- SVG path smoothly morphs from flat to curved
- Image reveals by growing width and fading in
- All elements animate on page load with staggered timing

### Featured Work Section (Desktop)
- Cursor grows into a large circle when you hover over images
- A ripple wave expands from where your cursor is
- Project titles slide in from the left side
- Carousel scrolls smoothly with speed boost based on scroll velocity
- Images move and scale based on scroll position

### Featured Work Section (Mobile)
- Ripple effect appears when you hover over images
- Title slides in with fade effect
- Touch-friendly carousel you can swipe through

### What's New Section
- Post cards show ripple effects when you hover
- Carousel auto-rotates with progress indicators
- Swipe support on mobile to navigate posts
- Custom cursor follows your mouse

### Scroll Marquee (Our Services)
- Text continuously scrolls from right to left
- Scrolling speed increases when you scroll the page fast
- A pill-shaped cursor appears on hover showing "Send Us your Brief" with an arrow
- Ripple effect expands when you hover
- Cursor scales up with a bouncy animation

## Common Animation Patterns

### Scale Animation (Bouncy)
```typescript
gsap.to(element, { scale: 1, duration: 0.8, ease: "back.out(1.7)" })
```
Creates a bouncy scale effect that overshoots slightly then settles.

### Ripple Effect
```typescript
gsap.to(ripple, { scale: 1.5, duration: 1.2, ease: "power2.out" })
```
Expands a circular ripple outward from a point.

### Smooth Follow
```typescript
gsap.to(cursor, { x, y, duration: 0.3, overwrite: "auto" })
```
Smoothly moves cursor to follow mouse position.

### Slide In
```typescript
gsap.to(element, { x: 0, opacity: 1, duration: 0.4, ease: "power3.out" })
```
Slides element in from the side while fading in.

### Velocity Boost
```typescript
const velocity = Math.abs(self.getVelocity())
const boost = gsap.utils.clamp(1, 5, 1 + velocity / 800)
```
Increases animation speed based on scroll velocity (1x to 5x).

## Libraries Used
- **GSAP** - Professional animation library
- **ScrollTrigger** - Scroll-based animation plugin
- **React Hooks** - State management for animations
- **Lucide React** - Icons (ArrowUpRight)
