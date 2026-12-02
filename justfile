_default:
    @just --list --unsorted

# Open the website in the browser; it updates on every save
dev: _install
    bunx vite --open

# Format all TypeScript and JSON
fmt: _install
    bunx biome format --write .

# Typecheck TypeScript and Svelte files and lint TypeScript
lint: _install
    bunx svelte-check --fail-on-warnings
    bunx biome lint .

# Verify formatting and lints without changing anything
check: lint
    bunx biome format .

# Build the website into dist/
build: _install
    bunx vite build

# Serve the documentation for this repository
docs:
    @kb-check lint --fix docs
    @mdbook serve

# Job that is run on every commit in CI
ci: check build
    @kb-check lint docs

_install:
    bun install --frozen-lockfile --silent
