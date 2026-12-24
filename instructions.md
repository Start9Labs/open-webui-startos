# Open WebUI

## Documentation

- [Open WebUI documentation](https://docs.openwebui.com/) — the upstream user and operator guide covering models, RAG, integrations, and the admin settings.

## What you get on StartOS

- A **Web UI** interface for chatting with large language models, managing conversations, uploading documents for RAG, and administering users.
- Pluggable LLM backends: Open WebUI **auto-detects** compatible StartOS AI services installed alongside it — [Ollama](https://github.com/Start9Labs/ollama-startos), [vLLM](https://github.com/Start9Labs/vllm-startos), [llama.cpp](https://github.com/Start9Labs/llama-cpp-startos), [Strata](https://github.com/Start9-Community/strata-startos), and [Maple Proxy](https://github.com/Start9-Community/maple-proxy-startos) — and wires them up from the **Configure Backends** action, plus any number of external OpenAI-compatible endpoints you add yourself (OpenAI, OpenRouter, etc.).
- Optional self-hosted web search via [SearXNG](https://github.com/Start9Labs/searxng-startos), wired up for you so Open WebUI's web-search toggle works without entering a URL — whichever of the two you installed first.
- An admin password reset action so you can recover the first admin account if you lose the credentials.

## Getting set up

Installing takes a few minutes: StartOS starts Open WebUI once during install so it can create its database and be configured before you ever open it. The progress bar shows this as **Copying bundled models**, then **Preparing the database and models**.

1. Decide which LLM backends you want, and install the local ones first. Open WebUI auto-detects these StartOS AI services and connects to them for you — **Ollama** (local models), **vLLM**, **llama.cpp**, **Strata**, and **Maple Proxy** (all OpenAI-compatible). Strata publishes its API key only after you run its **API Key** action, so run that first. For external providers (OpenAI, OpenRouter, etc.) nothing extra is needed.
2. **Start Open WebUI, open the Web UI interface, and register the first account — whoever registers first becomes the admin. Do this _before_ running Configure Backends: the action refuses to run until an admin exists, because writing backend config before then corrupts the database.**
3. Run the **Configure Backends** action:
   - Under **Connect detected services**, check the StartOS AI services you want to use. Their internal URL is filled in automatically, along with the API key wherever Open WebUI can read it (Ollama needs none over the internal network; vLLM, llama.cpp, and Strata publish theirs). Maple Proxy gets a placeholder key, which works when your Maple API key is saved in Maple Proxy; otherwise replace it with your key in Open WebUI's admin settings, under **Connections**.
   - Under **OpenAI-Compatible Providers**, add a row for each external endpoint: a base URL (e.g. `https://api.openai.com/v1`) and an optional API key.
4. (Optional) To enable web search, install **SearXNG**, then in Open WebUI open **Settings → Web Search** (under the **Admin** section) and turn web search on. The engine and query URL are filled in for you.

## Using Open WebUI

### Web UI

The **Web UI** is where users sign in, chat with models, upload documents, and where the admin manages users from the **Admin Panel** and global settings from the **Admin** section of **Settings**.

Use an **HTTPS** address from the **Web UI** interface to sign in. If StartOS signed the certificate, [trust your server's Root CA](https://docs.start9.com/start-os/trust-ca.html) on the device you use to sign in.

If you integrate Open WebUI into another website, have that website's server call the API. Its browser code cannot read Open WebUI's API responses directly.

The **Runtimes** installer in Open WebUI is unavailable on StartOS, including installation over SSH. To run Ollama or llama.cpp on your StartOS server, install it as a separate service and connect it with **Configure Backends**. You can still connect to backends that are already running elsewhere.

### Working with files from shared volumes

Open WebUI can work on files you keep in StartOS shared volumes, such as a projects folder on an external drive. They are available to a **Local** machine added in Open WebUI, and to Python tools and functions.

1. In StartOS, open **System → Shared Volumes** and create a volume, or pick one you already have.
2. Give Open WebUI access to it, either there or on this service's **Shared Volumes** tab. **Read** lets Open WebUI open the files; **Read/write** also lets it change and delete them. Open WebUI restarts.
3. The files are now at `/mnt/volumes/<volume name>`. Tell the model that path, or set it as the machine's **Start directory** to begin there. Otherwise a **Local** machine starts in its own workspace folder, which is kept and backed up with Open WebUI.

**Every Open WebUI user who can use the Local machine, or a tool that works with files, can reach every volume you share with Open WebUI.** Share only what those users and the models they run may see, and choose **Read** unless files need to change.

Save files inside a volume's own folder: anything saved directly in `/mnt/volumes` is lost when Open WebUI restarts. Renaming a volume changes its path, so update any start directory or tool that uses the old one.

If a volume is offline or its name is too long, Open WebUI keeps running and the **Shared Volumes** health check names the volume. Reconnect offline drives or shares. If the check asks you to shorten a volume name, rename it in StartOS.

On a local volume or external drive, other services may be unable to open files the Local machine creates. If so, ask it to run `chmod a+r` on them, or `chmod a+rw` to let other services change them too.

Shared volumes do not add documents to a Knowledge Base; upload those in Open WebUI. StartOS backs shared volumes up separately from Open WebUI.

### Two-factor sign-in

An administrator can require an authenticator app under **Settings → Authentication** in the **Admin** section. Keep the single-use recovery codes somewhere safe. If the first admin loses both the authenticator and those codes, use **Reset Admin Two-Factor Authentication** on StartOS, sign in with the password, redeem the returned token within 30 minutes, and enroll a new authenticator.

If both the password and authenticator are lost, run **Reset Admin Password first**, then recover two-factor authentication. Resetting the password invalidates any two-factor recovery token issued earlier. Other users should contact their administrator for account recovery.

### Actions

- **Configure Backends** — choose which LLM backends Open WebUI talks to. Re-run any time you add or remove a provider. Open WebUI restarts so the new wiring takes effect.
- **Reconnect SearXNG** — restore web search's connection to SearXNG. Open WebUI normally keeps that address correct for you, but if it gets changed by hand in **Settings → Web Search** it stops doing so, and web search breaks with no way to fix it from the interface. This puts the right address back and resumes maintaining it, after asking you to confirm. Open WebUI restarts; nothing else you've configured is touched. You don't have to go looking for it — if the address is one Open WebUI can no longer manage, StartOS prompts you to run this. (Leave the Searxng Query URL field alone and you'll never need it at all.)
- **Memory Settings** — tune how Open WebUI remembers things about you between chats. Turn on **background memory review** to have the model update your memories by itself every few messages, instead of only when you ask it to remember something. Each review is an extra request to the model, so on a slow local model or a paid API keep the interval high. The two limits set how much memory text goes into each chat; raise them as your memories grow, but on a model with a small context window a large limit leaves less room for the conversation. Memory must be turned on in Open WebUI for any of this to apply. Changes take effect on your next message; Open WebUI doesn't restart.
- **Reset Admin Password** — generate a fresh random password for the first admin user. Useful if you've lost the password. It asks for confirmation first, since the old password stops working and the account is signed out on every device. Its authenticator is not removed. The new password is shown once; copy it before dismissing.
- **Reset Admin Two-Factor Authentication** — recover the first admin account after losing its authenticator and recovery codes. It asks for confirmation before replacing both and signing the account out on every device. The password does not change. Copy the one-time token and use it at sign-in within 30 minutes to enroll a new authenticator; running the action again replaces the previous token.
