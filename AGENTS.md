# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Seed `openai.api_base_urls`/`api_keys` as empty arrays, not absent.** Without them upstream stores its own hosted endpoint, which reads back as a user-added provider, and the next Configure Backends run enables the OpenAI API against it.
- **Rewrite a backend's URL in place, never by remove-and-append.** `openai.api_keys` is index-aligned with `openai.api_base_urls`.
- **Never change `ON_SERVER_ID` in `machines.ts`.** It is stored in users' databases, and is all that ties a connection to this server's Open Terminal.
- **A new compatible backend is one `KNOWN_BACKENDS` entry in `backends.ts` plus a `backend(...)` line in `dependencies.ts`.** The action, the dependency's `enabled`, and the state sync all derive from the entry.
