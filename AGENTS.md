# RPN Kit website engineering

Build a static, discoverable site for GitHub Pages. All content must render as semantic HTML without JavaScript. Each locale and article has a stable canonical URL, matching alternate-language link, useful title and description, and accessible internal links. The interactive calculator loads locally on calculator routes and must not block the static content.

Use readable English identifiers, immutable data where practical, descriptive names, small functions, no explanatory code comments, and no third-party trackers. Never publish credentials or unverified store URLs, claims of official manufacturer affiliation, or claims of full hardware parity. Educational examples must have independent expected results. Preserve mobile engine attribution and check numerical regressions before asserting parity.

Run `python3 -B src/build.py`, `python3 -B -m unittest discover -s tests -p 'test_site.py'` and the engine-specific tests before pushing. Keep generated `docs/` deployable at the repository project path as well as a configured custom domain. Do not alter the mobile app or its data from this repository.
