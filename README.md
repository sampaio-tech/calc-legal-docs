# RPN Kit website

A static bilingual website for RPN Kit, built for GitHub Pages. The app is independent of calculator manufacturers. The educational content is original and the calculator previews reuse the mobile computation engines with the limitations documented in `engine/README.md`.

## Build locally

Python 3.10+ renders indexable, semantic HTML. No web framework, server, account or tracking script is required. The generated site is committed in `docs/` so publishing can use the default GitHub Pages branch directory directly.

```sh
python3 -B src/build.py
python3 -B -m unittest discover -s tests -p 'test_site.py'
python3 -m http.server --directory docs 8000
```

Open http://localhost:8000. The generated relative navigation works both at a project subpath and at the root of a custom domain. The site URL used for canonical URLs and sitemap entries defaults to `https://sampaio-tech.github.io/calc-legal-docs/`. Set `SITE_URL` when building for a verified custom domain. Set `RPN_KIT_APP_STORE_URL` only after the owner confirms the actual listing URL. The Play link uses the package identifier `com.sampaiotech.rpnkit`; listing availability depends on release approval.

Build and test the calculator bridge with the commands in `engine/README.md`. It requires the Dart SDK only for regeneration; the deployed site uses static browser scripts. The mobile sources are pinned snapshots, so re-sync intentionally and run engine regressions after changes. Browser memory is not saved or transmitted by this site.

## Publish to GitHub Pages

In Settings → Pages, select Deploy from a branch, `main`, `/docs`. The `.nojekyll` marker permits direct deployment of the generated site. No secret or hosted backend is necessary.

The privacy policy and terms are static URLs in both languages:

- `/privacy-policy/` and `/terms-of-use/` (Brazilian Portuguese)
- `/en/privacy-policy/` and `/en/terms-of-use/` (English)

The site includes unique titles and descriptions, canonical URLs, matching hreflang, structured data and a sitemap. Search Console should use the actual deployed URL and sitemap. A project-path GitHub Pages website cannot control the root-level crawler robots.txt for the entire host; the included robots.txt becomes authoritative at the site root when a dedicated domain is configured. Do not promise rankings or indexing. Check the live URLs after deployment.

## Content and policy maintenance

Edit `content/pages.json` with the English and Brazilian Portuguese article/legal pairs. Keep the effective policy in sync with the actual release, current services and data safety/store disclosures. The support and privacy contact authorized for RPN Kit is `anasampaiodev@gmail.com`. Verify store developer identity separately before submission. Update this policy before introducing new trackers, advertising, accounts, billing or production service configuration. Terms are not a substitute for legal review.

This project does not modify the mobile app. Add the live policy URL to the RPN Kit settings and store listing using the app's own confirmed configuration. Keep the standalone APK/AAB and signing credentials outside this repository.
