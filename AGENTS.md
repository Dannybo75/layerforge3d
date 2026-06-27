# LayerForge 3D Agent Guide

## Project Overview

LayerForge 3D is a dark, responsive marketing website for a custom 3D printing business. The main experience is a single-page TanStack Start route with service cards, material guidance, a gallery lightbox, an instant quote estimator, testimonials, FAQ content, and a Netlify Forms quote request form.

## Technology

- TanStack Start with React 19 and TanStack Router
- Vite for local development and production builds
- Tailwind CSS 4 utility classes plus custom CSS in `src/styles.css`
- `lucide-react` for interface icons
- Netlify Forms for quote/contact submissions with file uploads

## Key Files

- `src/routes/index.tsx`: The full LayerForge landing page, interactive quote estimator, gallery lightbox, and contact form.
- `src/routes/__root.tsx`: Root document shell and SEO metadata.
- `src/styles.css`: Global theme, dark background, animation keyframes, reduced-motion behavior, and base styles.
- `public/__forms.html`: Static hidden form used by Netlify to register the multipart `quote-request` form at deploy time.
- `netlify.toml`: Netlify build and dev configuration.

## Conventions

- Keep the site as a premium technology aesthetic: dark surfaces, blue and orange accents, glass-like cards, restrained glow, and rounded controls.
- Use lucide icons for service, benefit, and action iconography.
- Do not add social media links or icons.
- Preserve accessible labels, visible focus states, semantic sections, and reduced-motion support.
- For Netlify Forms in this TanStack Start app, keep the React form name and field names aligned with `public/__forms.html`.
- Do not store quote submissions locally. Netlify Forms handles persistence for submitted requests.

## Non-Obvious Decisions

- The hero visual is a CSS-built animated 3D printer/model instead of an external asset, keeping the page fast and avoiding licensing or network dependencies.
- Gallery items use generated visual panels and a lightbox interaction rather than remote images, so the project remains self-contained.
- The instant quote calculator is an on-page estimate only; final pricing is expected to be confirmed after manual review.
