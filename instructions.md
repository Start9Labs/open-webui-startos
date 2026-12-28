# Open WebUI

## Documentation

- [Open WebUI documentation](https://docs.openwebui.com/) — the upstream user and operator guide covering models, RAG, integrations, and the admin settings.

## What you get on StartOS

- A **Web UI** interface for chatting with large language models, managing conversations, uploading documents for RAG, and administering users.
- Pluggable LLM backends: Open WebUI **auto-detects** compatible StartOS AI services installed alongside it — [Ollama](https://github.com/Start9Labs/ollama-startos), [vLLM](https://github.com/Start9Labs/vllm-startos), [llama.cpp](https://github.com/Start9Labs/llama-cpp-startos), [Strata](https://github.com/Start9-Community/strata-startos), and [Maple Proxy](https://github.com/Start9-Community/maple-proxy-startos) — and wires them up from the **Configure Backends** action, plus any number of external OpenAI-compatible endpoints you add yourself (OpenAI, OpenRouter, etc.).
- An optional computer for your models: connect [Open Terminal](https://github.com/Start9Labs/open-terminal-startos) and they can run commands, work with files, browse the web and use a desktop, in a separate workspace for each user.
- Optional self-hosted web search via [SearXNG](https://github.com/Start9Labs/searxng-startos), wired up for you so Open WebUI's web-search toggle works without entering a URL — whichever of the two you installed first.
- An admin password reset action so you can recover the first admin account if you lose the credentials.

## Getting set up

Installing takes a few minutes: StartOS starts Open WebUI once during install so it can create its database and be configured before you ever open it. The progress bar shows this as **Copying bundled models**, then **Preparing the database and models**.

1. Decide which LLM backends you want, and install the local ones first. Open WebUI auto-detects these StartOS AI services and connects to them for you — **Ollama** (local models), **vLLM**, **llama.cpp**, **Strata**, and **Maple Proxy** (all OpenAI-compatible). Strata publishes its API key only after you run its **API Key** action, so run that first. For external providers (OpenAI, OpenRouter, etc.) nothing extra is needed.
2. **Start Open WebUI, open the Web UI interface, and register the first account — whoever registers first becomes the admin. Do this _before_ running Configure Backends: the action refuses to run until an admin exists, because writing backend config before then corrupts the database.**
3. Run the **Configure Backends** action:
   - Under **Connect detected services**, check the StartOS AI services you want to use. Their internal URL is filled in automatically, along with the API key wherever Open WebUI can read it (Ollama needs none over the internal network; vLLM, llama.cpp, and Strata publish theirs). Maple Proxy gets a placeholder key, which works when your Maple API key is saved in Maple Proxy; otherwise replace it with your key in Open WebUI's admin settings, under **Connections**.
   - Under **OpenAI-Compatible Providers**, add a row for each external endpoint: a base URL (e.g. `https://api.openai.com/v1`) and an optional API key.
4. (Optional) To enable web search, install **SearXNG**, then in Open WebUI open **Settings → Web Search** and turn web search on. The engine and query URL are filled in for you.

5. (Optional) To give your models a computer, install and start **Open Terminal**, then run the **Configure Open Terminal** action and turn on **Connect Open Terminal on this server**. In a chat, click the cloud icon below the message box and choose **Open Terminal**.

## Using Open WebUI

### Web UI

The **Web UI** is where users sign in, chat with models, upload documents, and where the admin manages users and server-wide settings under **Settings**.

Use an **HTTPS** address from the **Web UI** interface to sign in. If StartOS signed the certificate, [trust your server's Root CA](https://docs.start9.com/start-os/trust-ca.html) on the device you use to sign in.

If you integrate Open WebUI into another website, have that website's server call the API. Its browser code cannot read Open WebUI's API responses directly.

The **Runtimes** installer in Open WebUI is unavailable on StartOS, including installation over SSH. To run Ollama or llama.cpp on your StartOS server, install it as a separate service and connect it with **Configure Backends**. You can still connect to backends that are already running elsewhere.

### Two-factor sign-in

An administrator can require an authenticator app under **Settings → Authentication**. Keep the single-use recovery codes somewhere safe. If the first admin loses both the authenticator and those codes, use **Reset Admin Two-Factor Authentication** on StartOS, sign in with the password, redeem the returned token within 30 minutes, and enroll a new authenticator.

If both the password and authenticator are lost, run **Reset Admin Password first**, then recover two-factor authentication. Resetting the password invalidates any two-factor recovery token issued earlier. Other users should contact their administrator for account recovery.

### Open Terminal

A machine you connect can be used only by admins at first. To let others use it, open **Settings → Integrations**, edit the machine under **Machines**, and choose who has access. Give access only to people you trust: whoever has it can run commands, and the separate workspaces are for tidiness, not protection from each other.

To use an Open Terminal server running somewhere else, add its address and API key under **Other Open Terminal servers** in the action. An `https` address needs a certificate from a public authority, so for Open Terminal on another StartOS server, use a public domain with a Let's Encrypt certificate.

### Actions

- **Configure Backends** — choose which LLM backends Open WebUI talks to. Re-run any time you add or remove a provider. Open WebUI restarts so the new wiring takes effect.
- **Configure Open Terminal** — connect or disconnect Open Terminal on this server, and add, edit or remove Open Terminal servers elsewhere. Disconnecting a machine also forgets who had access to it. Open WebUI restarts.
- **Reconnect SearXNG** — restore web search's connection to SearXNG. Open WebUI normally keeps that address correct for you, but if it gets changed by hand in **Settings → Web Search** it stops doing so, and web search breaks with no way to fix it from the interface. This puts the right address back and resumes maintaining it, after asking you to confirm. Open WebUI restarts; nothing else you've configured is touched. You don't have to go looking for it — if the address is one Open WebUI can no longer manage, StartOS prompts you to run this. (Leave the Searxng Query URL field alone and you'll never need it at all.)
- **Memory Settings** — tune how Open WebUI remembers things about you between chats. Turn on **background memory review** to have the model update your memories by itself every few messages, instead of only when you ask it to remember something. Each review is an extra request to the model, so on a slow local model or a paid API keep the interval high. The two limits set how much memory text goes into each chat; raise them as your memories grow, but on a model with a small context window a large limit leaves less room for the conversation. Memory must be turned on in Open WebUI for any of this to apply. Changes take effect on your next message; Open WebUI doesn't restart.
- **Reset Admin Password** — generate a fresh random password for the first admin user. Useful if you've lost the password. It asks for confirmation first, since the old password stops working and the account is signed out on every device. Its authenticator is not removed. The new password is shown once; copy it before dismissing.
- **Reset Admin Two-Factor Authentication** — recover the first admin account after losing its authenticator and recovery codes. It asks for confirmation before replacing both and signing the account out on every device. The password does not change. Copy the one-time token and use it at sign-in within 30 minutes to enroll a new authenticator; running the action again replaces the previous token.
