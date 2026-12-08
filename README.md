# CyberEye website

React + Vite + TypeScript + Motion, with self-hosted Geist and Geist Mono.

Edit text and settings in `src/content.ts`. Change the colour in `src/styles.css` (`--accent`).

## Logo
Save your logo as `public/logo.png` (exactly that name) and commit it. Do this while the
WordPress site is still live, or use your original file.

## Local preview
    npm install
    npm run dev

## Publish
1. Create a GitHub repository and upload everything in this folder, including the hidden
   `.github` folder (if your upload skips it, use Add file > Create new file and name it
   `.github/workflows/deploy.yml`, then paste the contents).
2. Repository Settings > Pages > Source: **GitHub Actions**.
3. Actions tab: run "Deploy to GitHub Pages" (it also runs on every push to `main`).
4. Preview at https://USERNAME.github.io/REPO/

## Before switching the live domain
- Set `formEndpoint` in `src/content.ts` and send a test message.
- Set `privacyUrl` to a privacy policy that will still exist after the switch.
- This is a one-page site. Every other WordPress URL (service pages, blog, FAQ, about,
  privacy, booking) will return 404 unless you rebuild or redirect it.
- Export or back up WordPress first, and note your current DNS records.

## Cloudflare
1. GitHub Settings > Pages > Custom domain: `www.cybereyeaw.com`. Then run the workflow again.
2. Cloudflare > DNS: replace the `www` record with `CNAME www -> USERNAME.github.io`.
   Leave MX and TXT records alone (email).
3. For the bare domain, add A records to 185.199.108.153, 185.199.109.153,
   185.199.110.153, 185.199.111.153.
4. Start with the records "DNS only" until GitHub issues the certificate and
   "Enforce HTTPS" can be ticked, then turn the proxy on.
5. Cloudflare > SSL/TLS: use **Full (strict)**.
6. Rebuild the site after a domain change, and purge the Cloudflare cache.
