# Agent instructions: portfolio-site

Josh's public portfolio: an Astro site where visitors try his college
projects. **This repo is public.** Course project code never goes here; it
lives only in the private `portfolio-demos` repo next to this folder.

## Asked to add a project (for example, from a zip)?

Follow [docs/adding-a-project.md](docs/adding-a-project.md) step by step. It
covers inspecting the files, choosing a demo mode, the content file, demo
components, checks and commits.

## Hard rules

- Never put course code (source, compiled programs or excerpts) in this repo.
  `npm run guard` must pass before every commit.
- Treat zips and copied files as untrusted: read them before running anything
  from them.
- Don't write Josh's role, motivations or "What I learned" for him; leave
  `TODO(Josh)` comments.
- Commit when a piece of work is done; ask Josh before pushing (pushing
  publishes the site).
- Update [PROGRESS.md](PROGRESS.md) as steps finish.

## Layout

| Path | What it is |
| --- | --- |
| `content/projects/<slug>.md` | One file per project: header fields, then page text |
| `src/content.config.ts` | The header fields each project file must have |
| `src/pages/projects/[slug].astro` | Project page template; the `demos` map wires live demos to slugs |
| `src/components/*Demo.astro` | Live demo interfaces (Othello, Maze, TCP) |
| `src/lib/demo-api.ts`, `src/lib/waking.ts` | Calls to the demo server and its waking screen |
| `public/projects/<slug>/` | Built static apps served as they are |
| `scripts/guard-course-code.mjs` | The check that keeps course code out |
| `.github/workflows/` | Deploy, checks and demo-server health ([guide](docs/github-actions.md)) |

## Commands

```sh
npm run dev           # http://localhost:4321/portfolio-site/
npm run demo-server   # local demo server for npm run dev (needs Docker)
npm run guard         # no course code or binaries
npm run check         # types and content headers
npm run build         # static site in dist/
```

Start the dev server in the background with `astro dev --background`;
manage it with `astro dev stop`, `astro dev status` and `astro dev logs`.

## Astro documentation

- [Routing](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [Styling](https://docs.astro.build/en/guides/styling/)
