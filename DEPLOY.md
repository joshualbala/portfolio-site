# Deploying the portfolio

Two hosts, both free:

| Piece | Host | How it updates |
| --- | --- | --- |
| The site (this repo) | GitHub Pages | Push to `main`: the **Deploy site** workflow builds and publishes it |
| The demo server (`portfolio-demos`, private) | Render | Push to `main`: Render rebuilds the Docker image |

The demo server is already live at
<https://portfolio-demos-oygs.onrender.com/api/health>. These steps put the
site online.

## Before the first deploy

1. **Choose the address.**
   - `https://joshualbala.github.io/portfolio-site/`: works as the repo is
     named now. Nothing to change.
   - `https://joshualbala.github.io/`: rename this repo to
     `joshualbala.github.io` (Settings → General → Repository name), then set
     `base: '/'` in `astro.config.mjs` and update the URL in `README.md`. Only
     one repo per account can have this address. Datadew Valley keeps working
     at `/Datadew-Valley/` either way.
2. **Replace the placeholders.** Search the project files for `TODO(Josh)`:

   ```sh
   grep -rn "TODO(Josh)" content
   ```

   Anything left is visible in the page source, and empty sections show as
   headings with nothing under them. Write them or delete those sections.
3. **Run the checks locally:**

   ```sh
   npm run guard && npm run check && npm run build
   ```

## First deploy

1. **Turn on Pages.** On GitHub, open the repo → **Settings** → **Pages**.
   Under **Build and deployment**, set **Source** to **GitHub Actions**.
   (From the terminal instead: `gh api -X POST repos/joshualbala/portfolio-site/pages -f build_type=workflow`.)
2. **Push:**

   ```sh
   git push origin main
   ```

3. **Watch it run.** Open the repo's **Actions** tab. **Deploy site** runs
   two jobs, build then deploy; it takes about a minute. A green check means
   it's live, and the deploy job shows the URL.
4. **Visit the site.** The first time a demo loads after a quiet spell, the
   server takes up to a minute to wake; the page shows a timer.

## Updating

- **Text:** edit `content/projects/<name>.md`, commit, push. Live about a
  minute later.
- **Demo server:** commit and push in `portfolio-demos`. Render rebuilds it
  (a few minutes); its dashboard shows progress.
- **Checking a change first:** push to a branch and open a pull request. The
  **Checks** workflow runs the guard, type check and build without
  publishing. Merge when it's green.

## When something goes wrong

| What you see | Why | Fix |
| --- | --- | --- |
| Deploy fails at "Keep course code out" | The guard found course code or a binary | Remove the file it names; course code goes in `portfolio-demos` |
| Deploy fails at "Configure Pages" or "Publish" | Pages isn't set to GitHub Actions | First deploy, step 1; then re-run the workflow (Actions → the run → **Re-run all jobs**) |
| The site loads without styles, or links 404 | `base` in `astro.config.mjs` doesn't match the address | `/portfolio-site/` for the repo as named, `/` for `joshualbala.github.io` |
| A demo stays on "Waking up…" past two minutes | The server is down or out of free hours | Open the health URL above; check the Render dashboard; run **Demo server health** from the Actions tab |
| A demo says "This server only answers the portfolio site" | The site is on an address the server doesn't allow (a custom domain) | Add it to `ALLOWED_ORIGINS` in the Render service's environment, comma-separated |
