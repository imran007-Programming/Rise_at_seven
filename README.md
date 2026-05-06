# Rise at Seven

A modern content marketing agency website built with Next.js and GSAP animations.

## 🚀 Live Demo

**[Visit Rise at Seven](https://rise-at-seven-olive.vercel.app/)**

## GSAP Animations

### Hero Section
- **Title Animation**: Text lines fade in and slide up with staggered timing
- **Badge Animation**: "#1 Most recommended" badge fades in and slides up
- **Awards Row**: Award images fade in and slide up together
- **Center Image**: Image grows from 0 width to full width with opacity fade
- **Bottom Text**: Text sections fade in and slide up at different times
- **SVG Morph**: Bottom overlay SVG path morphs from flat line to curved wave

### Featured Work Section
- **Cursor Scale**: Cursor grows into a large circle on hover with bouncy back.out easing (0.8s duration)
- **Ripple Effect**: Circular ripple expands from cursor position (1.2s duration)
- **Title Slide**: Project titles slide in from left with opacity fade
- **Smooth Scroll**: Carousel scrolls smoothly with velocity-based speed boost (1x to 5x)
- **Image Animation**: Images move and scale based on scroll position

### What's New Section
- **Post Card Ripple**: Ripple effect expands on card hover
- **Cursor Animation**: Custom cursor scales up with bouncy animation
- **Mobile Carousel**: Auto-rotating carousel with progress indicators
- **Touch Support**: Swipe gestures for mobile navigation

### Scroll Marquee (Our Services)
- **Continuous Scroll**: Text scrolls from right to left continuously
- **Velocity Boost**: Scroll speed increases based on page scroll velocity
- **Pill Cursor**: Rounded pill-shaped cursor appears on hover (180px × 50px)
- **Ripple Expansion**: Ripple effect expands on hover (1.2s duration)
- **Cursor Scale**: Cursor scales up with bouncy animation (0.8s duration)

### Navbar
- **Scroll Hide**: Navbar slides up when scrolling down
- **Scroll Show**: Navbar slides down when scrolling up
- **Item Hover**: Navbar items scale and change color on hover

## Animation Libraries

- **GSAP** - Professional animation library for smooth, performant animations
- **ScrollTrigger** - GSAP plugin for scroll-based animations
- **React Hooks** - State management for animation logic

## Key Animation Patterns

- **Bouncy Scale**: `ease: "back.out(1.7)"` for elastic feel
- **Smooth Follow**: 0.3s duration for cursor tracking
- **Staggered Animations**: Sequential animations with delays
- **Ripple Effects**: Expanding circular waves from cursor position
- **Velocity Boost**: Dynamic speed based on scroll velocity
