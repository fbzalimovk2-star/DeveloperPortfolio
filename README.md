# Portfolio v1.0

A static Next.js portfolio with independent VELORA and NEXORA demo case studies. Built with TypeScript, Tailwind CSS and Motion. The public identity defaults to **Portfolio**.

## Local development

Install Node.js 24 and run these commands in the project root.

```sh
npm ci
npm run dev -- --port 3213
```

Open [the local preview](http://localhost:3213). The predev and prebuild scripts restore the four WebP screenshots from assets.mjs. Keep public/.nojekyll in source control.

## Production checks

Set NEXT_PUBLIC_BASE_PATH to the site path without a trailing slash. Leave it unset for a root site. For example, in PowerShell for a repository named portfolio, run

```powershell
$env:NEXT_PUBLIC_BASE_PATH = '/portfolio'
npm run build
node verify.mjs --online
```

The export is in out/. The verifier follows local links, anchors, scripts, styles, fonts and images on the homepage and both case studies. The optional --online flag checks external links. To preview a root deployment, clear NEXT_PUBLIC_BASE_PATH before rebuilding.

## GitHub Pages deployment

1. After approval, put the project source on the default branch of the intended GitHub repository. Include .github/workflows/pages.yml and package-lock.json. Exclude dependencies, build output and local environment files.
2. In Settings → Pages, select **GitHub Actions** as the source.
3. In Actions → Deploy portfolio → Run workflow, choose the default branch. Leave **Publish** unchecked for a build and artifact check. The workflow derives the path from Pages settings.
4. Only when approved to publish, run the workflow again on the default branch with **Publish** checked. Check the deployment URL, refresh /velora/ and /nexora/ under the site path, then test both live demos.

Pushes and tags do not trigger deployment. Only out/ is uploaded as a Pages artifact. No personal token is required. See [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Public settings and content

NEXT_PUBLIC_DEVELOPER_NAME overrides the public label. NEXT_PUBLIC_CONTACT_URL enables an optional approved contact link. Set these in .env.local for local use or in the workflow build environment for Pages. Rebuild after changes. All NEXT_PUBLIC values are public. Never use them for credentials.

The project text lives in app/projects.ts. Screenshots come from [VELORA](https://github.com/fbzalimovk2-star/VELORA/tree/main/docs/screenshots) and [NEXORA](https://github.com/fbzalimovk2-star/NEXORA/tree/main/docs/screenshots).

## FORMA

The independent architecture concept uses AI-assisted development and ImageGen architectural views. The four WebP screenshots in public/forma are converted from [the original site captures](https://github.com/fbzalimovk2-star/FORMA/tree/main/docs). Check /forma/ alongside the other routes.

## ATLAS

The [ATLAS reader](https://github.com/fbzalimovk2-star/ATLAS) case study uses four WebP captures from the [public demo](https://fbzalimovk2-star.github.io/ATLAS/). Verify /atlas/ and both external links after deployment.

## MAISON

The independent fictional restaurant case study uses browser captures from the [public site](https://fbzalimovk2-star.github.io/MAISON/). See the [source and production notes](https://github.com/fbzalimovk2-star/MAISON) for generated imagery, simulated reservations and cross-browser tests. Verify /maison/ after deployment.
