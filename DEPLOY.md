# Life-board deployment

## Current state (checked 2026-12-22)
- Repository `jh2ee/Life-board` is **private**.
- The app is static and Pages-ready: root `index.html`, `manifest.webmanifest`, `sw.js`, icons, `.nojekyll`.
- The automation token available here has no Pages permission (`GET /repos/jh2ee/Life-board/pages` returned 403), so Pages cannot be enabled or inspected from this environment.

## GitHub Pages from a private repository
Per GitHub Docs ("Creating a GitHub Pages site"):
- GitHub Pages is available in public repositories on GitHub Free, and in public **and private** repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, or GitHub Enterprise Server.
- If the owning personal account is on GitHub Free, the repository must be public.
- **Warning:** a Pages site is publicly available on the internet even if its repository is private. Publishing a site privately (read-access only) requires an organization on GitHub Enterprise Cloud.

So for this personal private repository:
1. Confirm the account plan is GitHub Pro or higher.
2. Repository → Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)`.
3. The site will be public at the Pages URL even though the repo stays private. Personal records are not in the repo; app data stays in each visitor's browser localStorage.

Official reference: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Alternatives if the site must stay private
- Keep using the single-file HTML copy locally.
- Serve the folder from a device/VPS lee controls, behind authentication.
- Use an Enterprise Cloud organization with privately published Pages.
