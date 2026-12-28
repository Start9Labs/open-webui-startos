<p align="center">
  <img src="icon.svg" alt="Open WebUI Logo" width="21%">
</p>

# Open WebUI on StartOS

> Everything not listed in this document should behave the same as upstream
> Open WebUI. If a feature, setting, or behavior is not mentioned here, the
> upstream documentation is accurate and fully applicable — see the
> Documentation section of `instructions.md` for links.

[Open WebUI](https://github.com/open-webui/open-webui/) is a chat interface for large language models. This package wires it to the LLM backends already on your server, keeps those connections pointing at the right addresses as they move, and closes off the parts of upstream that reach out to the internet by default.

- **Upstream repo:** <https://github.com/open-webui/open-webui/>
- **Wrapper repo:** <https://github.com/Start9Labs/open-webui-startos>

---

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

---

## Image and Container Runtime

Upstream's digest-pinned prebuilt image runs Python on Debian, with a thin `Dockerfile` layer that changes two runtime components:

- **Playwright's Node.js.** Python Playwright runs its own bundled `driver/node`. The layer replaces it with the official matching-architecture Node from the stage pinned in `Dockerfile`. A build guard requires a strictly newer release of the same major, and verifies the installed binary. The default image includes the driver but no browser; this package does not enable upstream's browser-install step.
- **pip's trusted roots.** Tool and function requirements use the application's interpreter and its pip. That pip trusts its vendored root certificates as well as system trust. The layer upgrades it to exclude the compromised emSign ECC Root CA - G3, rejecting servers whose certificates chain only to that root.

Both changes target `/usr/local/bin/python`, the interpreter used by upstream's startup and requirement installer. Bootstrap pip uses verified system trust; the build rejects G3 in either the resulting pip bundle or system bundle.

| Property      | Value                                                                 |
| ------------- | --------------------------------------------------------------------- |
| Image         | Local security wrapper; upstream and Node digest pins in `Dockerfile` |
| Architectures | x86_64, aarch64                                                       |
| Entrypoint    | Upstream's                                                            |

| Subcontainer           | Purpose                                                 |
| ---------------------- | ------------------------------------------------------- |
| `open-webui-sub`       | The `primary` daemon — the one to `attach` to           |
| `open-webui-bootstrap` | Temporary; the install-time first boot                  |
| `webui-model-seed`     | Temporary; copies the baked model cache onto the volume |

## Volume and Data Layout

Two volumes, and one of them never enters a container.

| Volume       | Mount Point         | Purpose                                                               |
| ------------ | ------------------- | --------------------------------------------------------------------- |
| `open-webui` | `/app/backend/data` | `webui.db`, uploaded documents, the vector store, and the model cache |
| `startos`    | — (host side)       | `store.json`; never mounted into a container                          |

**Mounting the volume hides something the image ships.** Open WebUI bakes a 265 MB model cache into `/app/backend/data/cache` — embedding models, Whisper, and tiktoken vocabularies — and the volume covers exactly that path, so on a fresh install all of it is invisible and every model would be re-fetched from HuggingFace on demand. A temporary container therefore mounts the same volume a second time out of the way and copies the cache across before anything else runs. It copies without overwriting, so a model you have since downloaded is left alone and later updates are a no-op.

## File Models

One model, on the `startos` volume. **Open WebUI's own configuration is not a file** — it lives in `webui.db`, and the package writes to that database directly.

| File         | Format | Modelled                | Written by                            |
| ------------ | ------ | ----------------------- | ------------------------------------- |
| `store.json` | JSON   | Yes — `FileHelper.json` | Install, every start, and the actions |

| Key                  | Purpose                                                               |
| -------------------- | --------------------------------------------------------------------- |
| `WEBUI_SECRET_KEY`   | A 64-character secret signing every session, generated at install     |
| `managedConfig`      | The last value this package wrote for each database key it reconciles |
| `managedBackendUrls` | The last URL it wrote for each backend, per backend                   |

The last two are ownership bookkeeping, and they are what make the reconciliation safe: they let the package tell a value it still owns from one you have changed since.

### Why configuration goes into the database, not the environment

Since 0.10, Open WebUI reads a PersistentConfig key from the environment **only when no row exists for it yet**. After the first launch the stored row wins for good. An environment variable is therefore a one-shot seed and never an override — so anything this package has to be able to change later has to be written into `webui.db` instead.

That splits the settings into three groups:

**Environment, re-read every launch** — the session secret, the allowed browser origins, secure session cookies, and switches that disable the version-update check, admin analytics, and Runtimes.

**Seeded once at install** and yours from then on: both backend types start disabled, the OpenAI provider arrays start empty, community sharing is off, and the search engine is set to SearXNG. Upstream defaults both backend types to enabled, which would have Open WebUI dialling backends nobody selected. The empty arrays matter for a subtler reason: with no OpenAI base URL in the environment, upstream substitutes its own hosted endpoint and stores that, which would then show up as a pre-filled provider on every fresh install.

**Reconciled on every start** — the SearXNG web-search endpoint, and the address and key of a connected Open Terminal (see [Dependencies](#dependencies)). The SearXNG endpoint's correct value changes under you when SearXNG is installed, when its assigned bridge port moves, or when SearXNG rotates the key it publishes for dependents, so the package re-asserts it. That key rides in the URL as Basic credentials (`dependent:<key>@`), because SearXNG's password gate also covers the internal address. **A value you have changed by hand is never overwritten**; instead the package raises a task rather than fighting you for the key.

## Dependencies

Seven optional packages, and **which ones are declared follows what is actually wired up** rather than what is installed.

| Dependency      | Role                                                              |
| --------------- | ----------------------------------------------------------------- |
| `ollama`        | Local LLMs over Ollama's native API                               |
| `vllm`          | Local LLMs over an OpenAI-compatible API                          |
| `llama-cpp`     | Local GGUF models over an OpenAI-compatible API                   |
| `strata`        | A local model on an NVIDIA GPU, OpenAI-compatible API             |
| `maple-proxy`   | Maple's privacy-preserving OpenAI-compatible inference            |
| `open-terminal` | A Linux machine for models to run commands and work with files on |
| `searxng`       | A self-hosted web-search backend                                  |

A backend becomes a `running` dependency, at the minimum version `KNOWN_BACKENDS` names, once you select it in Configure Backends, and stops being one when you deselect it. Open Terminal works the same way through Configure Open Terminal. SearXNG is listed but never declared: web search reaches it whenever it is installed. Nothing here is required, and Open WebUI runs perfectly well pointed only at a remote provider you configure yourself.

**Addresses are resolved over the LXC bridge and repaired when they move.** A backend install, uninstall, or port change re-runs the package's setup and heals the stored URL with a single restart; a routine dependency update, where the assigned port does not change, restarts nothing.

**Open Terminal is one entry in Open WebUI's own machine list,** `machines.connections` in `webui.db`, found by its fixed id, `startos-open-terminal`. The package owns that entry's URL and API key and rewrites both on start, so a moved port, a rotated key or a reinstalled Open Terminal needs one automatic restart and nothing from the user. Its name, access grants and other settings belong to the user and are kept. While Open Terminal is uninstalled, the entry stays as it was. The dependency is declared while the entry exists and is enabled in Open WebUI.

**Published keys are read from a dependency's `public` volume,** mounted afresh on each read, so a reinstalled dependency's new key replaces the old one.

**Ownership is decided per array entry, not per setting.** Open WebUI keeps all OpenAI-compatible providers in one list, mixing this package's entries with any you add by hand — and several backends share the same bridge host, differing only by port, so nothing about a URL identifies it. `managedBackendUrls` is what attributes each one. An entry the package has no record for is claimed only if it already matches the resolved address, so an older install starts healing from the next Configure Backends run rather than having a guess imposed on it.

## Network Access and Interfaces

One interface, serving the chat UI and Open WebUI's API.

| Interface | Id   | Type | Port | Description                     |
| --------- | ---- | ---- | ---- | ------------------------------- |
| Web UI    | `ui` | ui   | 8080 | The web interface of Open WebUI |

The port is bound on the `ui-multi` MultiHost and is not masked. The package keeps the Secure flag on Open WebUI's browser access and refresh cookies. An HTTP address can load the sign-in page without supporting a browser session.

The package sets `CORS_ALLOW_ORIGIN` to the enabled, non-local Web UI origins. This restricts cross-origin API reads and Socket.IO connections from browsers; it does not block all HTTP requests. Open WebUI restarts when the allowlist changes. If no non-local address is enabled, the allowlist trusts no browser origin. Clients that send no `Origin` header are unaffected by this allowlist.

## Installation and First-Run Flow

**Install runs Open WebUI once, to completion, before the service ever starts.** Only that first launch creates `webui.db` and its schema — migrations run at import and configuration defaults are seeded during startup — so doing it during install is what lets every later write assume the table is there, with no first-run branching anywhere else in the package.

It is allowed ten minutes: a fresh database plus the embedding model load is slow on a slow disk. Failing that fails the install and rolls it back, which is the right outcome, because everything downstream assumes this boot happened.

No credential is shown. **The first account created in the web UI becomes the administrator**, and nothing else is required — though a fresh install has no LLM backend connected, so the first thing to do is run Configure Backends.

## Actions

Six actions, all available whether or not the service is running.

### Configure Backends

Selects which LLM backends Open WebUI connects to — the installed StartOS ones, and any OpenAI-compatible provider you add by hand.

- **What it changes:** the backend URL and key arrays in `webui.db`, the enable flags derived from them, the package's dependencies, and the ownership records in `store.json`.
- **Cost:** seconds, then a restart.
- **Repeat safety:** idempotent. Deselecting a backend removes this package's entry for it; providers you added yourself are left alone.
- **Keys are handled per backend.** Some publish a credential the package can read; others get a non-empty placeholder, because Open WebUI rejects an empty key field — replace it if the provider needs a real one. A backend that publishes its key but hasn't generated one yet (Strata, before its **API Key** action runs) fails the action with a message naming that action, rather than being connected with an empty key.

### Configure Open Terminal

Connects the Open Terminal service on this server, and any Open Terminal server elsewhere, as machines in Open WebUI.

- **When to run it:** to give models a machine to work on, or when a user added a remote Open Terminal server's address or key wrongly.
- **What it changes:** `machines.connections` in `webui.db`, and through it the `open-terminal` dependency. The form lists every `http(s)` machine, including ones added in Open WebUI's own settings; machines Open WebUI installed itself over SSH or locally are left alone and not shown.
- **Access:** a machine it adds is usable by Open WebUI admins only, which is upstream's behavior for a connection with no access grants. Admins open it to others in Open WebUI under **Settings → Integrations**.
- **Cost:** seconds, then a restart.
- **Repeat safety:** idempotent. Editing a listed machine keeps the settings the form doesn't show, its access grants included. Turning the switch off, or deleting a row, removes that machine with those settings; files in its workspaces are not touched.
- **Failure:** it refuses to connect this server's Open Terminal when its address or key can't be read, which means it isn't installed or is too old. It does not test remote addresses.

### Reconnect SearXNG

Points web search back at SearXNG and resumes maintaining the address.

- **When to run it:** the search address was changed by hand and Open WebUI stopped keeping it current. This is what the task below asks for.
- **Confirmation:** asks before running, since it replaces the search address and restarts the service.
- **What it changes:** the search endpoint in `webui.db`, and the ownership record that makes the package own it again.
- **Cost:** seconds, then a restart.
- **Repeat safety:** idempotent, and it touches nothing else.

### Memory Settings

Sets Open WebUI's memory tuning, which upstream seeds from environment variables into `webui.db` and has no admin UI field for: background review on or off (`memories.background_review.enable`, default off), the review interval in user messages (`memories.review_interval_turns`, default 10), and how many characters of memory go into each chat, for memories about the user (`memories.user_char_limit`) and for related context (`memories.context_char_limit`), both default 2000.

- **What background review does:** every N user messages, Open WebUI sends the last ~16 messages and the user's existing memories to the same chat model and applies the add/replace/move/remove operations it returns. Those memories carry `"created_by": "background_review"` in the memory row's `meta`. It is an extra model call per review, and it only runs while Memory is on both server-wide (`memories.enable`) and in the user's own settings (sent as `features.memory` with each chat).
- **What it changes:** those four keys in `webui.db`, nothing else. The form prefills from the database, so it always shows what is in effect.
- **Cost:** seconds, no restart. Upstream reads these keys from the database on every chat request.
- **Limits:** both character limits have a floor of 250 (upstream raises a lower value to 250), so the form refuses less. Text past a limit is dropped without notice, and a higher limit uses more of a small model's context.
- **Repeat safety:** idempotent.

### Reset Admin Password

Generates a new password for the first admin account. Run it when locked out.

- **Confirmation:** asks before running, since the current password stops working and the account is signed out on every device.
- **What it changes:** uses upstream's password update operation to rotate the session stamp and clear pending MFA challenges and recovery tickets along with the password. The enrolled authenticator remains in place.
- **Cost:** seconds, with up to two minutes allowed for importing upstream's authentication modules.
- **Repeat safety:** safe to re-run; each run generates a fresh password.
- **Outputs:** the new password. It is not recoverable afterwards.

### Reset Admin Two-Factor Authentication

Recovers the first admin account when its authenticator and recovery codes are lost, using the same upstream operation as `open-webui mfa reset`.

- **Confirmation:** asks before replacing the authenticator and recovery codes and signing the account out on every device.
- **What it changes:** clears the old factor and recovery codes, rotates the session stamp, and creates a hashed one-time recovery ticket. The password is unchanged; global two-factor enforcement remains enabled if configured.
- **Cost:** seconds, with up to two minutes allowed for importing upstream's authentication modules.
- **Outputs:** a masked, copyable token valid for 30 minutes. Sign in with the password, redeem the token, and enroll a new authenticator.
- **Repeat safety:** a later run replaces the previous token. Reset the password first if both credentials are lost: a password reset invalidates pending MFA recovery tickets.

Both recovery actions select the first administrator by `created_at`, then `id`, in a temporary container with the existing session secret and data volume. They refuse to run before upstream has migrated the authentication schema and disable migrations in the recovery container.

## Tasks

One task, and it is raised by a condition rather than at install.

| Task              | Severity    | Raised when                                                  | Cleared when                                                               |
| ----------------- | ----------- | ------------------------------------------------------------ | -------------------------------------------------------------------------- |
| Reconnect SearXNG | `important` | The stored search address is one this server does not manage | The action runs, SearXNG is uninstalled, or the value is corrected by hand |

This is the visible half of the never-overwrite rule: rather than reclaim a key you have edited, the package tells you the address may not reach SearXNG and offers to restore it. It clears itself on every exit, not only through the action.

## Health Checks

One check, on the only daemon.

| Check     | Displayed       | Method                          | Grace |
| --------- | --------------- | ------------------------------- | ----- |
| `primary` | "Web Interface" | `GET /health` on the local port | 2 min |

**It is a request rather than a port probe, deliberately.** uvicorn binds the socket well before the FastAPI app finishes starting, so a port check would report ready while the app is still coming up. `/health` flips only when it is actually serving.

The two minutes of grace covers the model load. A failure after that is the app — most often a backend it cannot reach or a configuration value it rejects, both named in the service logs.

## Backups and Restore

Both volumes are copied — `sdk.Backups.ofVolumes('open-webui', 'startos')` — except the `*-public` directories under `startos`, where other services' published credentials are mounted, and the model and speech caches under `cache/`. No dump step.

- **Included:** `webui.db` with every account, chat, and setting; uploaded documents and the vector store; and `store.json` with the session secret and the ownership records.
- **Skipped during backup and restore:** the embedding and Whisper model caches, the tiktoken cache, and temporary speech and transcription files. Backing up again to the same target removes copies an older backup left there.
- **Restore:** init copies the bundled models back from the image; other models need access to their download sources. The session secret and server-side session records are restored. Renewing a bound browser session still requires its key at the original origin. Backend addresses are re-resolved on the first start, so a backend that now sits on a different port is repaired rather than left broken.

## Limitations and Differences

1. **Environment variables cannot change a setting after the first launch.** Upstream reads PersistentConfig keys from the environment only while no row exists, which is why this package writes to `webui.db`.
2. **Both backend types start disabled** and the provider list starts empty, unlike upstream.
3. **A setting you change by hand is never overwritten** — the package raises a task instead. The exception is the address and key of this server's Open Terminal, which are re-asserted on every start while it is connected.
4. **Community sharing starts off.** The version-update check and admin analytics are disabled.
5. **The Runtimes installer is disabled** for local and SSH targets. StartOS does not supervise Open WebUI-managed runtimes. Files a local runtime writes outside the data volume do not survive container replacement.
6. **The first account created is the administrator**, and no credential is generated for you.
7. **Remote Open Terminal servers need a certificate Open WebUI trusts** when their address is `https`. An address of another StartOS server signed by that server's own Root CA is refused.
8. **Web search requires SearXNG installed and enabled** in Open WebUI's own admin panel; installing it is not enough on its own.
9. **No riscv64 build.** x86_64 and aarch64 only.

---

## Quick Reference for AI Consumers

```yaml
package_id: open-webui
image: ghcr.io/open-webui/open-webui # extended by the package's Dockerfile
architectures:
  - x86_64
  - aarch64
subcontainers:
  - open-webui-sub # the running daemon
  - open-webui-bootstrap # temporary; install-time first boot
  - webui-model-seed # temporary; seeds the baked model cache onto the volume
volumes:
  open-webui: /app/backend/data
  startos: host side (store.json)
file_models:
  - store.json # Open WebUI's own config lives in webui.db, not a file
startos_managed_env_vars:
  - WEBUI_SECRET_KEY
  - CORS_ALLOW_ORIGIN
  - ENABLE_VERSION_UPDATE_CHECK
  - ENABLE_ADMIN_ANALYTICS
  - WEBUI_SESSION_COOKIE_SECURE
  - ENABLE_RUNTIMES
dependencies: # all optional; a backend or open-terminal is declared only while connected through its action, searxng never
  - ollama
  - vllm
  - llama-cpp
  - strata
  - maple-proxy
  - open-terminal
  - searxng
interfaces:
  ui: { type: ui, port: 8080 }
actions:
  - configure-backends
  - configure-open-terminal
  - reconnect-searxng
  - memory-settings
  - reset-password
  - reset-admin-mfa
tasks:
  - { action: reconnect-searxng, severity: important } # conditional, not install-time
health_checks:
  - primary # displayed "Web Interface"; GET /health
```
