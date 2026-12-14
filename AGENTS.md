# Architecture

- Keep procedural WebGL artwork in a lazy-loaded React Three Fiber scene with a static fallback and reduced-motion support, so graphics failures never block the website.
- Use the shared global CSS tokens for the kinetic visual system and local font packages for typography, so all routes share the redesign without external font imports.
- Keep portfolio content driven by the existing product catalogue, so cards and status counts remain consistent with product pages.
- Give catalogue products canonical standalone pages with shared visual marks and explicitly synthetic interactive previews, so product identity stays consistent without presenting concepts as live tools.
- Deduplicate React and eagerly optimize every dependency first reached through a lazy chunk (the 3D renderer, tooltip provider, and the Black Box page's Radix and form libraries) in Vite, so dependency discovery cannot mix React runtimes in an already-open preview.
- Drive scroll-linked motion through the shared ScrollEffects engine (data-scroll, data-reveal, data-magnetic CSS variables) and pause WebGL render loops off-screen, so effects stay in sync, cost nothing while idle and honour reduced motion in one place.
- Route all scrolling through the shared Lenis instance (SmoothScroll, scrollToElement) and leave nav clearance to the CSS scroll-padding, so inertia, anchors and programmatic jumps agree and reduced motion falls back to native scrolling.
- Build page heroes and particle artwork from the shared PageHero and ParticleArtwork components, and keep three.js imports inside the lazy scene modules, so every route gets the same treatment without pulling the renderer into the main bundle.
- Keep the Black Box product name, prices, tiers and copy in src/data/blackBox.ts and follow the copy rules in context.md (no compliance or certification claims, no em dashes, human review on every AI claim), so the owner can rename or reprice in one place and the page stays within what is true.
