# Life-board deployment

## Current state (checked 2026-12-22)
- Repository `jh2ee/Life-board` was made **public** again on 2026-12-22 at lee's instruction (verified `private: false`).
- The app is static and Pages-ready: root `index.html`, `manifest.webmanifest`, `sw.js`, icons, `.nojekyll`.
- Pages is **not enabled yet** (`GET /repos/jh2ee/Life-board/pages` returns 404). Enabling it from this environment is blocked: `POST /repos/jh2ee/Life-board/pages` returns 403 "Resource not accessible by personal access token" — the automation token has no Pages permission. The Actions workaround is also blocked: creating `.github/workflows/pages.yml` (contents API and Git Data tree) returns the same 403 — the token has no Workflows permission.
- To finish: either lee enables it manually (Settings → Pages → Deploy from a branch → `main` / `/ (root)`), or the token is reissued with Pages (write) and/or Workflows permission and reconnected. Expected site URL once enabled: `https://jh2ee.github.io/Life-board/`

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
