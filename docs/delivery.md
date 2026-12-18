# Local release and maintenance

The portfolio runs as a static React application. There is no active Azure site. From the repository root in Git Bash:

```bash
cd portfolio
npm ci
npm run lint -- --deny-warnings
npm test
npm audit
npm run build
npm run preview -- --host 127.0.0.1 --port 4186 --strictPort
```

In a second terminal in the same app directory, run `npx playwright install chromium` once and `npm run test:ui`. Alternatively set CHROME_PATH to an installed Chrome executable. The UI tests use a mock clipboard and never send mail. Vite preview does not apply Azure headers.

## Content

- Edit bilingual entries in src/data/resume.ts and professional links in src/data/profile.ts. French is the default. The language preference is the only application value saved in local storage.
- Professional credentials and courses have separate lists. Only add verified credentials. Empty lists of projects and credentials have no navigation or placeholder cards.
- Add reviewed projects in src/data/projects.ts following src/types/project.ts. Only Completed entries are returned by the public service. Review translations, screenshots, alt text, URLs and permissions before publishing.
- Only after explicit approval, place the sanitized PDF at src/assets/cv-public.pdf. Build and run the UI checks. Without this file the résumé link stays hidden. Never add the source résumé.
- Contact prepares a draft in the visitor’s mail app. There is no automatic submission, database or tracking.

## Verification on 2026-12-18

Local Chrome, 11 widths from 320 to 2560 px. Checks included keyboard menu, language retention, filters, disclosure, contact draft, simulated clipboard, reduced motion, anchor targets and unknown routes. Local HTTP simulation used the configured security headers. This does not validate the Azure edge service.

Mobile Lighthouse sample during development: performance 97, accessibility 100, SEO 100 and best practices 100. LCP 0.92 s, CLS 0. Separate local web-vitals sample for filter and experience clicks: INP 16 ms. These are lab samples, not field data or a WCAG certification. Verify the LinkedIn profile manually because automated access was refused.

## Optional future release

Confirm a new Azure target and its token before running the manual workflow on master. Check the public headers, asset cache, direct navigation and contact links after deployment. Only then add absolute canonical, sharing and sitemap URLs. Review dependency advisories before releases.
