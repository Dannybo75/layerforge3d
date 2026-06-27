# LayerForge 3D Website

LayerForge 3D is a modern, responsive website for a custom 3D printing business. It presents services, material options, a portfolio-style gallery, an instant quote estimator, customer reviews, FAQs, and a quote request form with file upload support.

## Tech Stack

- TanStack Start
- React 19
- TanStack Router
- Tailwind CSS 4
- Vite
- lucide-react
- Netlify Forms

## Local Development

Install dependencies if needed:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Netlify Forms

The quote request form is implemented with Netlify Forms and supports multipart file uploads. The static registration form lives at `public/__forms.html`; keep its fields synchronized with the React form in `src/routes/index.tsx`.
