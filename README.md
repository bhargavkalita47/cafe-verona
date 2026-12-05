# Café Verona — concept frontend

Adapted directly from the user-supplied PRISM still-image-patched archive. Retains the captured HTML structure, original CSS, JS animation bundle, and WebGL JSON scene. No original backend, analytics, video, external social accounts, or original photography is included. The contact form is deliberately disabled; actual business information is not verified. Photos are Unsplash stock references (not photographs of Verona), with local abstract fallbacks. Confirm rights to the original code, fonts, animated artwork and other material before publishing.

## Local
Run `npm start` and open http://127.0.0.1:4174. No install required. Stock photographs load from Unsplash when online. Optionally run `npm run media` once on a connected computer to cache the photos locally; the site will then reference the cached files.

## Cloudflare
Build command `npm run build`; output `dist`. For Workers: `npx wrangler deploy` after build.

## Media
The stock URLs used are:
- https://images.unsplash.com/photo-1554118811-1e0d58224f24
- https://images.unsplash.com/photo-1509042239860-f550ce710b93
- https://images.unsplash.com/photo-1495474472287-4d71bcdd2085
- https://images.unsplash.com/photo-1447933601403-0c6688de566e

Hero texture uses a stock photograph via the original patched texture loader; on failure it uses the existing gradient fallback. Uncaptured decorative line art is substituted. Only the source homepage was captured, so links navigate to sections. Menu copy is illustrative, not a verified menu.
