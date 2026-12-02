---
name: overview
description:
  Explains what this practice repository is for and how a workshop participant adds themselves to
  the team page.
metadata:
  provenance: agent
  reviewers: []
  state: draft
---

# Overview

This repository is a playground where workshop participants practice working together on GitHub:
making a branch, opening a pull request, getting a review and seeing colleagues' changes arrive in
`main`. It follows the same rules as every other cmn-community-code repository, described in
[working on a shared repository](https://github.com/cmn-community-code/weetwinkel/blob/main/docs/01_software_development/collaboration.md).

## The website

The code is a one-page Svelte website that shows a card for everyone who joined the workshop. Run
`just dev` inside `devenv shell` to open it in the browser.

- `src/team.ts` holds the list of people on the page. Each entry has a `name`, a `role` and a short
  `message`.
- `src/App.svelte` shows that list as cards, styled in CMN's colors and fonts.
- `src/assets/` holds images, such as the cmn-community-code logo.

## The practice round

Every participant adds their own card to the end of the list in `src/team.ts` and opens a pull
request for it. Since everyone edits the same list at the same time, the second and third pull
requests will be out of date with `main` once the first one is merged. This is on purpose: it shows
what happens when colleagues work on the same file. Both sides only add a different entry to the
list, so the agent can combine them by keeping all entries.

After their card is merged, participants can make a second, freer change, such as a new color, an
extra field on the card or a new section on the page.
