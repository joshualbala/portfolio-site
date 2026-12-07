# portfolio-site

Public portfolio site: pages, demo interfaces and Markdown content. Built with
[Astro](https://astro.build).

Course project code never goes in this repo. Server-backed demos call a
private demo server, which returns results only.

## Docs

- [DEPLOY.md](DEPLOY.md): putting the site online and updating it.
- [docs/adding-a-project.md](docs/adding-a-project.md): adding a project
  (written so another agent can follow it from a zip of files).
- [docs/github-actions.md](docs/github-actions.md): how the workflows work,
  with exercises.
- [PROGRESS.md](PROGRESS.md): milestone status.

## Editing text

Each project is one file in `content/projects/<name>.md`: a header (title,
course, stack, demo mode, summary, optional repo link) and then the page text.

## Run locally

```sh
npm install
npm run dev        # http://localhost:4321/portfolio-site/
```

`npm run dev` talks to a demo server on this machine (see `.env.development`).
Start it first, in a second terminal (needs Docker Desktop and the
`portfolio-demos` image, built with `docker build -t portfolio-demos .` in that repo):

```sh
npm run demo-server
```

Without it, demo pages stay on "Waking up the demo server" and the browser
console shows `ERR_CONNECTION_REFUSED` for `localhost:8080`.

`npm run build` produces the static site in `dist/`, pointed at the live demo
server. `npm run guard` checks that no course code or compiled programs are in
the repo, and `npm run check` checks types and project headers.
