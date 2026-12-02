# WangBen Portfolio

A bilingual (Chinese / English), responsive personal portfolio built with Vue 3, TypeScript, Vite and Lucide icons. Swiss-inspired editorial layout with an off-white canvas, strict grid, mono metadata, and vermilion accents.

## 1. Requirements

- Node.js 20.19+ or 22.12+
- npm 10+
- Git

## 2. Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## 3. Build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## 4. Personalize before publishing

Edit `src/data.ts` to update:
- Chinese and English profile copy
- skills
- project descriptions
- process / experience descriptions

Edit `src/App.vue`:
- Replace `hello@wangben.eu.cc` with your real public email.
- Replace the generic GitHub profile link (`https://github.com/`) with your GitHub profile.
- Add real project links only after they are public and verified.

The project descriptions are intentionally written as project directions, not claims of verified client delivery or measured outcomes. Replace them with accurate, publishable facts.

## 5. Deploy to GitHub

Create an empty GitHub repository, for example `wangben-portfolio`, then run:

```bash
git init
git add .
git commit -m "Initial WangBen portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wangben-portfolio.git
git push -u origin main
```

## 6. Deploy to Cloudflare Pages

1. Sign in at https://dash.cloudflare.com/
2. Open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the GitHub repository.
4. Configure:
   - Framework preset: `Vue`
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/`
5. Deploy. Cloudflare will provide a `*.pages.dev` preview URL.
6. Every push to the connected production branch (normally `main`) triggers a new deployment.

## 7. Connect `wangben.eu.cc`

Important: this domain is a subdomain under `eu.cc`, not necessarily a registrable root zone that can be added to Cloudflare as an independent zone. Cloudflare Pages custom-domain setup may require the zone to be active in the same Cloudflare account. First check whether Cloudflare accepts `wangben.eu.cc` as a zone and whether Gname allows changing authoritative nameservers for it.

If the zone can be activated:
1. Add the domain in Cloudflare and choose the Free plan.
2. Copy the exact authoritative nameservers Cloudflare assigns.
3. In Gname, change nameservers only if the domain control panel explicitly allows it for this domain.
4. Wait until Cloudflare reports the zone as Active.
5. In Pages → your project → Custom domains, add `wangben.eu.cc`.
6. Add `www.wangben.eu.cc` only if you have configured its DNS record and want the www hostname.
7. Wait for certificate issuance, then test HTTPS.

Do not copy example nameservers from tutorials. Use only the nameservers shown in your own Cloudflare dashboard.

If Cloudflare does not accept the domain as an independent zone, use the DNS provider that manages `eu.cc` / the domain's authoritative DNS to create the required CNAME or other records. Then follow Cloudflare's current custom-domain instructions. If the parent-zone operator does not permit the required DNS changes, use a domain you control at its registrable root (for example, a separately registered `.com` domain) instead.

## 8. Notes

- This is a static portfolio; it does not require a VPS, database, or Java backend.
- `public/_headers` adds basic security headers on Cloudflare Pages.
- `public/_redirects` provides SPA fallback routing.
- Overseas hosting generally does not require mainland China ICP filing solely for that overseas-hosted site. If you later move the service to a mainland China server, check the then-current filing requirements with the hosting provider and MIIT.
