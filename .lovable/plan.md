# InteractUp website rebuild

## Goal
Turn the supplied InteractUp HTML and moss-green visual theme into the working home page, preserving its community information, initiatives, programs, and governance content.

## Build
- Replace the template home page with a responsive, single-page InteractUp experience and clear in-page navigation.
- Keep the provided white, charcoal, and moss palette with tactile paper-like cards, editorial headings, and the original content hierarchy.
- Organize page content and repeatable initiative/pod/committee records in a focused data module, with the home page split into section components.
- Make the supplied interactions usable: mic booth with speech-recognition and demo fallback, live pod browsing, 3-step circle match, streak win/loss simulator, downloadable certificate, LinkedIn post copy, gallery filters, 10-minute peer-teaching timer, policy details modal, and partner inquiry form.
- Preserve the existing stats, pod sessions, experience gallery, Circle Matchmaker, Mind Nutrients, Startup Launchpad, Career Vault, committee roster, accountability policy, and calls to join. Keep any unspecified official contact destinations clearly treated as links from the supplied source.

## Technical details
Use the existing TanStack Start and Tailwind v4 setup. Implement React/TypeScript modules and semantic design tokens; do not introduce backend services or additional dependencies. Add a focused test for the non-punitive streak rule and verify the main page and interactions in the browser.
