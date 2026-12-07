# Learning GitHub Actions with this repo

GitHub Actions runs scripts on GitHub's machines when something happens in
your repo: a push, a pull request, a schedule, or a button press. This repo
has three workflows in `.github/workflows/`, each commented line by line.

## The pieces

```yaml
name: Deploy site          # shown in the Actions tab
on:                        # TRIGGERS: when it runs
  push:
    branches: [main]
jobs:                      # JOBS: run in parallel unless one "needs" another
  build:
    runs-on: ubuntu-latest # RUNNER: a fresh virtual machine, thrown away after
    steps:                 # STEPS: run in order; one failure stops the job
      - uses: actions/checkout@v7   # an ACTION: a packaged step someone published
      - run: npm run build          # a shell command
```

| Word | Meaning |
| --- | --- |
| Workflow | One YAML file in `.github/workflows/` |
| Trigger (`on:`) | The event that starts it: `push`, `pull_request`, `schedule`, `workflow_dispatch` (a button) and many more |
| Job | A set of steps on one machine. Jobs share files only through artifacts |
| Step | One command (`run:`) or one action (`uses:`) |
| Action | A reusable step, referenced as `owner/repo@version` |
| Runner | The machine: `ubuntu-latest`, `windows-latest`, `macos-latest` |
| `permissions:` | What the run's automatic token may do in your repo |
| Secrets | Passwords and keys stored in Settings → Secrets, read as `${{ secrets.NAME }}`, hidden in logs |
| Artifact | Files uploaded from one job for another job (or for you) to download |

## The three workflows

**`deploy.yml`, Deploy site.** On every push to `main`: install, run the
guard, type check and build, then publish `dist/` to Pages. Shows `needs:`
(deploy waits for build), `permissions:`, `concurrency:` (a newer push
cancels an older deploy) and `environment:` (the deploy URL on the run page).

**`checks.yml`, Checks.** On pull requests: the same checks without
publishing, run twice side by side on Node 22 and 24 using a `matrix`. It
writes a small table to the run's summary page through
`$GITHUB_STEP_SUMMARY`.

**`demo-health.yml`, Demo server health.** Every Monday on a `schedule`, and
whenever you press **Run workflow**: wakes the Render server, times how long
it takes, makes a real Othello request, and reports the time. Shows `cron`,
`env:`, step outputs (`$GITHUB_OUTPUT`), `timeout-minutes` and `::error::`
annotations. If it fails, GitHub emails you.

## Reading a run

Actions tab → click a run → click a job → expand a step to see its log. A
red ✗ marks the step that failed; its last lines usually say why. **Re-run
jobs** (top right) runs it again without a new commit.

## Exercises

Each takes a few minutes. Make the change on a branch and open a pull
request to see **Checks** run, or push to `main` to see it deploy.

1. **Press the button.** Actions → **Demo server health** → **Run
   workflow**. Open the run and read the summary: how long did the server
   take to wake?
2. **Change the schedule.** Make the health check run on Fridays at 17:00
   UTC. [crontab.guru](https://crontab.guru) translates cron lines into
   words.
3. **Break it on purpose.** On a branch, add a file named `test.c` and open a
   pull request. Watch the guard fail, read the error, then delete the file
   and watch it pass.
4. **Add a badge.** Put this at the top of `README.md`; it shows whether the
   last deploy passed:

   ```markdown
   ![Deploy](https://github.com/joshualbala/portfolio-site/actions/workflows/deploy.yml/badge.svg)
   ```

5. **Extend the matrix.** Add `os: [ubuntu-latest, macos-latest]` under
   `matrix` in `checks.yml` and `runs-on: ${{ matrix.os }}`. How many jobs
   run now?
6. **Write to the summary.** In `deploy.yml`, add a step after the build that
   appends the number of project pages to `$GITHUB_STEP_SUMMARY` (copy the
   pattern from `checks.yml`).
7. **Use a secret.** Create a repository secret named `GREETING` (Settings →
   Secrets and variables → Actions), then add a step
   `run: echo "${{ secrets.GREETING }}"`. What does the log show?

## Ideas for more workflows

- **Link checker:** after building, check every link on the site still works
  (for example with `lychee`), weekly or on pull requests.
- **Lighthouse score:** measure page speed and accessibility on each pull
  request and post the scores.
- **Image squeezer:** compress any images added to `public/` automatically.
- **Release notes:** when you tag a version, collect the commit messages into
  a GitHub release.
- **Welcome bot:** comment on a contributor's first pull request.

GitHub's own guide is at <https://docs.github.com/actions>, and published
actions are listed at <https://github.com/marketplace?type=actions>.
