# enciworks.top

Source of the Enci Works website: product pages, guides, privacy policies and support pages for iPhone and iPad apps by Enci Wang. A static Next.js export without client-side JavaScript.

```bash
npm ci
npm run build      # writes out/
npm run check      # facts, links, structured data, sitemap
npm run serve      # http://localhost:4321
```

With the local server running, `npm run check:browser` and `npm run check:keyboard` test layout, accessibility and keyboard use. They need Google Chrome.

Facts about the apps are in `data/public-apps.json`; texts are in `content/`. A push to `main` builds and checks the site. It is published only while the repository variable `PUBLISH` is `true`.

App names, icons, screenshots and texts belong to Enci Wang; all rights reserved. The font Hanken Grotesk is licensed under the SIL Open Font License, see `app/fonts/OFL.txt`. App Store badges are trademarks of Apple Inc.
