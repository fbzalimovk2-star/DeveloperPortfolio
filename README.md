# DeveloperPortfolio

A static Next.js portfolio with five independent case studies. Built with TypeScript, Tailwind CSS and Motion. The public identity defaults to **Portfolio**.

## Local development

Install Node.js 24 and run these commands in the project root.

```sh
npm ci
npm run dev -- --port 3213
```

Open [the local preview](http://localhost:3213). The predev and prebuild scripts restore the four WebP screenshots from assets.mjs. Keep public/.nojekyll in source control.

## Production checks

Set NEXT_PUBLIC_BASE_PATH to the site path without a trailing slash. Leave it unset for a root site. For example, in PowerShell for this repository, run

```powershell
$env:NEXT_PUBLIC_BASE_PATH = '/DeveloperPortfolio'
npm run build
node verify.mjs --online
```

The export is in out/. The verifier follows local links, anchors, scripts, styles, fonts and images on the homepage and all five case studies. The optional --online flag checks external links. To preview a root deployment, clear NEXT_PUBLIC_BASE_PATH before rebuilding.

## GitHub Pages deployment

1. After approval, put the project source on the default branch of the intended GitHub repository. Include .github/workflows/pages.yml and package-lock.json. Exclude dependencies, build output and local environment files.
2. In Settings → Pages, select **GitHub Actions** as the source.
3. In Actions → Deploy portfolio → Run workflow, choose the default branch. Leave **Publish** unchecked for a build and artifact check. The workflow derives the path from Pages settings.
4. Only when approved to publish, run the workflow again on the default branch with **Publish** checked. Check the deployment URL, refresh each case study, then check the five demos and three recordings.

Pushes and tags do not trigger deployment. Only out/ is uploaded as a Pages artifact. No personal token is required. See [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Public settings and content

NEXT_PUBLIC_DEVELOPER_NAME overrides the public label. NEXT_PUBLIC_CONTACT_URL enables an optional approved contact link. Set these in .env.local for local use or in the workflow build environment for Pages. Rebuild after changes. All NEXT_PUBLIC values are public. Never use them for credentials.

The display order, public disclosures and summaries live in app/catalog.json. Each case links to its original code. The optional database implementations are separate from the local demos. Screenshots come from [VELORA](https://github.com/fbzalimovk2-star/VELORA/tree/main/docs/screenshots) and [NEXORA](https://github.com/fbzalimovk2-star/NEXORA/tree/main/docs/screenshots).

## FORMA

The independent architecture concept uses AI-assisted development and ImageGen architectural views. The four WebP screenshots in public/forma are converted from [the original site captures](https://github.com/fbzalimovk2-star/FORMA/tree/main/docs). Check /forma/ alongside the other routes.

## ATLAS

The [ATLAS reader](https://github.com/fbzalimovk2-star/ATLAS) case study uses four WebP captures from the [public demo](https://fbzalimovk2-star.github.io/ATLAS/). Verify /atlas/ and both external links after deployment.

## MAISON

The independent fictional restaurant case study uses browser captures from the [public site](https://fbzalimovk2-star.github.io/MAISON/). See the [source and production notes](https://github.com/fbzalimovk2-star/MAISON) for generated imagery, simulated reservations and cross-browser tests. Verify /maison/ after deployment.

## Media and verification

The ATLAS, FORMA and MAISON videos in public/motion are silent captures of their public demos. They use native on-demand controls with text descriptions, MP4 and WebM encodings, and still posters. The public/flows captures show the keyboard-selected chart, the associated NEXORA activity and both views of a fictional VELORA order. All five source repositories remain separate.

The checked-in responsive WebPs in public/variants use 480, 768 and 1080 pixel widths for large screenshots. Keep their filenames synchronized with Shot in app/study.tsx. The six 1200 × 630 social cards in public/social use screenshots from the published demos. If the production URL changes, update app/projects.ts and verify.mjs. GitHub Pages serves the project robots file below /DeveloperPortfolio/. Crawler policy for the whole host depends on the root robots.txt.

The verifier checks media and page references, canonical URLs, social cards, unique titles and descriptions, sitemap entries and case-study navigation. Confirm reduced motion, keyboard focus on return and playback manually when replacing media.
