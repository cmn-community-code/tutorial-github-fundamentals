_default:
    @just --list --unsorted

_install:
    bun install --frozen-lockfile --silent

# Open the website in the browser with hot reloading
dev: _install
    bunx vite --open

# Checks and formats the codebase
check: _install
    bunx biome format --write .
    bunx svelte-check --fail-on-warnings
    bunx biome lint .
    bunx biome format .

# Build the website into dist/
build: _install
    bunx vite build

# Open the documentation in the browser
docs:
    @kb-check lint --fix docs
    @mdbook serve

# Job that is run on every commit in CI
ci: check build
    @kb-check lint docs
