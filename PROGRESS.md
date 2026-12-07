# Progress

Build log for the college projects portfolio, milestone by milestone.
Updated as each step finishes; committed at the end of each milestone.

Two repos:

- `portfolio-site` (this repo, public): pages, demo interfaces, Markdown content.
- `portfolio-demos` (private): the demo server, which runs the original course
  code. Course code never goes in this repo.

Status key: ✅ done · 🔄 in progress · ⏳ not started · 🙋 needs Josh

| # | Milestone | Status |
| --- | --- | --- |
| 1 | Private demo repo, course files, Docker image | ✅ 2026-12-06 |
| 2 | Othello end to end | ✅ 2026-12-06 (site not public yet: milestone 4) |
| 3 | Maze end to end | ✅ 2026-12-06 (site not public yet: milestone 4) |
| 4 | Site shell and GitHub Pages deploy | 🔄 live; home page left |
| 5 | Datadew Valley and State Machine Visualizer | ✅ 2026-12-07 |
| 5b | IP/TCP live demo | ✅ 2026-12-07 on branch `tcp-demo`; not merged until Sola agrees |
| 6 | DIAL.fm page | ⏳ |
| 7 | Mosaic Learning+ guest mode | ⏳ |

## 1. Private demo repo and Docker image ✅

- ✅ Private repo `joshualbala/portfolio-demos` created; GitHub confirms it is private.
- ✅ Othello and Maze source copied unchanged (checked byte for byte); no
  binaries or build output.
- ✅ Javalin gateway on Java 21, one adapter per project.
- ✅ Safeguards: 32 KB request cap, 2-second limit per call, 60 requests a
  minute per visitor, other sites refused, generic error messages.
- ✅ Docker image builds and runs every test inside Linux.

## 2. Othello end to end ✅

- ✅ Adapter around the original board rules; turn order, passing and game end
  added by the wrapper (said so on the page).
- ✅ Tests: 500 random games against an independent reference Othello, 0
  mismatches in legal moves, boards, turns, passes or scores.
- ✅ API deployed on Render (free web service), auto-deploys on push.
- ✅ Board in the browser (`/projects/othello/`): SVG board, legal moves
  marked, score, turn, pass notice, game-over result, New game.
- ✅ Waking screen: "Waking up the demo server, up to a minute" with a timer;
  the game starts on its own when the server answers.
- ✅ Tested in headless Chrome: a full 60-move game with two passes, New game,
  and the waking screen with the server stopped then started.
- 🙋 Text: the minimax paragraph and "What I learned" (marked `TODO(Josh)` in
  `content/projects/othello.md`).

## 3. Maze end to end ✅

- ✅ Maze API live on Render (`/api/maze/generate`, `/api/maze/solve`).
- ✅ Maze page (`/projects/maze/`): the maze drawn on a canvas from the hex
  cells, row and column inputs (2 to 100), Generate and Solve.
- ✅ Start and end default to opposite corners; clicking a room moves the
  start, then the end. The same room for both is refused.
- ✅ Solving animation: every room the search visits, in order, then the path
  from start to end. Skip button; no animation with reduced motion.
- ✅ Waking screen shared with Othello (`DemoWaking.astro`, `lib/waking.ts`).
- ✅ Tested in headless Chrome: 20 by 30 and 100 by 100 mazes, animation and
  Skip, custom start and end including a path to the top-left room; every
  path started and ended at the chosen rooms; Othello still works; no
  console errors. `npm run check` (Astro type check) is clean.
- 🙋 Text: "What I learned" (marked `TODO(Josh)` in `content/projects/maze.md`).

## 4. Site shell and GitHub Pages 🔄

- ⏳ Home page: bio, contact email, GitHub and LinkedIn, project cards.
- ✅ GitHub Actions: `deploy.yml` (guard, type check, build, publish to Pages
  on push to main), `checks.yml` (same checks on pull requests, Node 22 and
  24), `demo-health.yml` (weekly and on demand: wakes the demo server and
  makes a real request). All pass `actionlint`.
- ✅ `npm run guard`: fails if course code, course-language source files or
  compiled programs are in this repo; runs before every deploy. Tested
  against planted files.
- ✅ [DEPLOY.md](DEPLOY.md): deploy steps for Josh; [docs/github-actions.md](docs/github-actions.md):
  how the workflows work, with exercises.
- ✅ First deploy: Pages set to GitHub Actions; Deploy site run passed;
  Othello and Maze tested live in headless Chrome.
- ✅ Server unavailable (for example, the free plan paused for the month):
  after 75 seconds the waking screen says "Still waking up"; after 3 minutes
  it shows "The live demo isn't available right now" with Try again and
  stops sending requests. Shared by every demo through `lib/waking.ts`.
  Tested with no server, then Try again once the server was back.
- 🙋 OK to push this repo; choose the address (`joshualbala.github.io/portfolio-site/`
  or rename the repo for `joshualbala.github.io`); bio text, email, LinkedIn URL.

## 5. Datadew Valley and State Machine Visualizer ✅

- ✅ Datadew Valley page (`/projects/datadew-valley/`) with an "Open Datadew
  Valley" link to its own live site (joshualbala.github.io/Datadew-Valley/)
  and a link to its public repo. Change from the spec: it links to that
  deployment instead of building a second copy into this site, so there is
  one version to maintain.
- ✅ New optional `site` field in project headers for projects that already
  run live elsewhere.
- 🙋 Text: what the study looked at, your role, and what you learned (marked
  `TODO(Josh)` in `content/projects/datadew-valley.md`).
- ✅ State Machine Visualizer page (`/projects/state-machine-visualizer/`)
  linking to the course's own live copy (cs0320.github.io/State-Machine-Visualizer/)
  and its public repo (cs0320/State-Machine-Visualizer). Nothing is copied,
  so the spec's open question (the course's OK for a copy) no longer applies.
- 🙋 Text: your role and what you learned (marked `TODO(Josh)` in
  `content/projects/state-machine-visualizer.md`).

## 5b. IP/TCP live demo ✅ (branch `tcp-demo`)

- ✅ CS1680 Go code (`cmd/`, `pkg/`, `go.mod`, the four example networks)
  copied unchanged into `portfolio-demos/tcp/`. Left out: `util/`, test
  files, the PDF/PNG and editor settings.
- ✅ The Docker image builds `vhost` and `vrouter` from source in a Go stage;
  no binaries are committed.
- ✅ `POST /api/tcp/run` starts one program per node on fresh UDP ports and
  types a script at their prompts (listen, connect, send, read, close).
  Runs take 4–6 s, also with a tenth of a CPU (tested with `--cpus 0.1`).
  Two runs at a time; 15-second limit for this endpoint only.
- ✅ Page `/projects/tcp/`: choose a network, see it as a diagram, type a
  message, Run; the real output replays at twice the speed with the active
  node lit up. The page says the script and diagram were added for the
  portfolio.
- 🙋 Sola's OK to show the project, before `tcp-demo` is merged and pushed.
- 🙋 `tcp/pkg/lnxconfig` looks like course starter code. Is it fine to keep
  in the private repo? (It is never served.)
- 🙋 Text: partner credit and what you learned (`TODO(Josh)` in
  `content/projects/tcp.md`).

## 6–7 ⏳

Not started. Open items for Josh from the spec: teammates' and CS1680
partner's OK to show Mosaic Learning+ and DIAL.fm; the course's OK for the
State Machine Visualizer copy; the DIAL.fm video; a Piston API key.

## Adding future projects

[docs/adding-a-project.md](docs/adding-a-project.md) is a step-by-step
procedure another agent can follow when given a zip: inspect the files,
choose a mode (link, static, server or recorded), write the content file,
check, commit. `AGENTS.md` and `CLAUDE.md` in both repos point agents to it.
Project headers' `site:` field takes a full URL or a path on this site
(`projects/<slug>/`) for static builds.

## Decisions and open questions

- 🙋 Rate limit: 60 requests a minute per visitor may be tight if many people
  share one campus address; raising it to 300 is one Render setting.
- 🙋 `Networks-Final-Project` (DIAL.fm) is a public repo, against the spec's
  rule for course code. Making it private needs your CS1680 partner's OK.
