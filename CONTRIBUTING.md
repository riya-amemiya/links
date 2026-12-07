# Contributing to links

Please read [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before opening an issue or
pull request.

## Setup

This repository uses [Bun](https://bun.sh).

```sh
bun install
```

## Checks

Pull requests to `main` run:

```sh
bun run lint
bun run test
bun run build
bun run test:e2e
```

`bun run test:e2e` runs against the production build, so run `bun run build`
first. `bun run lint:fix` applies lint and format fixes.

## Content

Site content lives in `src/content/` and images for it in `public/content/`.
Icon keys used by links must match entries in `src/config/iconData.ts`.

## Pull requests

Target `main` and fill in the pull request template. Mergify merges pull
requests through its merge queue once CI passes. Pull requests from
contributors also need an approving review from `riya-amemiya`; the
maintainer's own pull requests enter the queue when they carry the `approve`
label. Dependabot pull requests enter the queue once CI passes, without a
review.

## Security

Report vulnerabilities as described in [SECURITY.md](SECURITY.md). Do not open
a public issue for a security problem.
