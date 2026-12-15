# HoloGrad

HoloGrad is a premium, database-free graduation celebration experience. Users personalize a graduation story in the browser, preview it, generate a URL-based share link, and open an immersive animated experience without accounts or server storage.

## Stack

- React 18 + TypeScript
- Vite
- React Router
- Three.js, React Three Fiber, and Drei
- Framer Motion and GSAP
- Lucide React
- Vitest

## Local development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Validation

```bash
npm run test
npm run lint
npm run build
npm run preview
```

## URL personalization

The `/g?data=...` route contains compact JSON encoded as UTF-8-safe URL Base64. The payload includes name, degree, institution, year, message, nickname, theme, and a version identifier. Fields are length-limited, decoded values are allowlisted and sanitized, and invalid payloads fall back to an error page.

No user data is stored in cookies, local storage, or a database. Sharing works across devices and browsers because the personalized state is carried entirely in the link.

## Deployment

The project is a static Vite application.

1. Push the repository to GitHub.
2. Import it into Vercel.
3. Use the detected Vite build settings.
4. Deploy.

`vercel.json` rewrites direct routes back to `index.html` so `/g` and `/create` refresh correctly.

## Known limitations

- Social platforms cannot generate a unique server-side Open Graph image for each personalized URL in a static-only deployment. HoloGrad uses a shared default preview image.
- Clipboard access depends on browser permission and a secure context.
- WebGL devices receive the cinematic Three.js scene; unsupported devices receive an animated Canvas fallback.
- Reduced-motion preferences disable intensive particle animation.
