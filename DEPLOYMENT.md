# Deployment

The site is a standard Next.js 16 application. Every route is prerendered at build time. The Node server is only used to serve those files and to resize images on demand through `next/image`.

- **Node.js:** 20.9.0 or newer (tested with 24.20.0).
- **Environment variables:** none required. Optionally set `PORT`, which `next start` uses (default `3000`).
- **Domain:** `SITE_URL` in `src/content/site.ts` (currently `https://www.nepalagritech.com.np`). It drives canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph URLs and structured data. Change it before building if the site goes live on a different domain.
- **No database, secrets or third-party services.** No analytics or cookies are included.

---

## Option A — Vercel (simplest)

1. Push the project to a Git repository (GitHub, GitLab or Bitbucket).
2. On Vercel, choose **New Project** and import the repository. The Next.js preset is detected automatically:
   - Build command: `npm run build`
   - Output: handled by Vercel
   - Install command: `npm install` (or `npm ci`)
3. No environment variables are needed. Deploy.
4. Add the domain `www.nepalagritech.com.np` under **Settings → Domains** and follow the DNS instructions. Redirect the apex domain to `www` (or the other way round) so it matches `SITE_URL`.

Image optimisation, caching and HTTPS are handled by Vercel.

## Option B — Standard Node.js hosting (VPS, cPanel Node app, Plesk and similar)

```bash
# on the server, inside the project folder
npm ci                 # installs exact versions from package-lock.json
npm run build          # creates .next/
PORT=3000 npm start    # serves the production build
```

Keep the process running with a process manager, for example PM2:

```bash
npm install -g pm2
pm2 start npm --name nepal-agritech -- start
pm2 save
pm2 startup            # follow the printed instruction to start on boot
```

Put a reverse proxy with HTTPS in front of it. Example for Nginx:

```nginx
server {
    server_name www.nepalagritech.com.np;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    client_max_body_size 1m;
    # listen 443 ssl; ssl_certificate ... (e.g. via certbot --nginx)
}
```

Notes:

- `sharp`, used for image optimisation, is installed automatically as a dependency of Next.js. On Linux servers run `npm ci` on the server itself (or on the same OS and CPU architecture) so that the correct native binary is installed.
- Optimised images are cached in `.next/cache/images`. The folder must be writable by the Node process.
- **cPanel "Setup Node.js App":** set the application root to the project folder and the startup file to `node_modules/next/dist/bin/next`, with the argument `start`. You can also add a `server.js` wrapper if the host requires one. Run `npm ci` and `npm run build` from the cPanel terminal.
- **Docker (optional):** a standard multi-stage `node:22-alpine` image running `npm ci && npm run build` and then `npm start` works. No Dockerfile is included because none was requested.

## Option C — Pure static hosting (not configured; only if no Node server is available)

The default setup needs the Node server (or Vercel) for `next/image` optimisation. If the site must be uploaded as plain files, a static export is possible, but it is **not configured or tested in this package**:

1. In `next.config.ts` add `output: "export"` and `images: { unoptimized: true }`. This serves the original JPEGs, so pages are heavier.
2. Run `npm run build`. The site is written to `out/`.
3. Upload `out/` to the web root. Configure the host to serve `404.html` for unknown paths.

Test this thoroughly if you choose it. Options A and B are the recommended methods.

---

## After deploying

- Open `/`, `/sitemap.xml`, `/robots.txt` and `/opengraph-image` on the live domain.
- Download the brochure from the header and check that `/downloads/nepal-agritech-2027-brochure.pdf` is served as `application/pdf`.
- Test social sharing with the Facebook Sharing Debugger and LinkedIn Post Inspector, and structured data with Google's Rich Results Test (`ExhibitionEvent`).
- Submit `https://www.nepalagritech.com.np/sitemap.xml` in Google Search Console.
- If this site replaces the existing website, old URLs (such as `/exhibitor-registration/`) will return 404. Add redirects in `next.config.ts` (`async redirects()`) once the old-to-new URL mapping is confirmed. None were guessed.
