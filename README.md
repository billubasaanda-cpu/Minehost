# MineHost GitHub

Free Minecraft Java (PaperMC) + Bedrock (GeyserMC & Floodgate) server hosting automation powered by GitHub Actions (up to 6 hours per session).

## Features

- **PaperMC Automation**: Generates `server/server.properties`, `server/eula.txt`, `server/plugins/Geyser-Spigot/config.yml`, `minehost.config.json`, `README.md`, and `.github/workflows/minehost-server.yml`.
- **4-Player Ready Defaults**: Configurable Minecraft version (`1.21.4` default), 2–4 GB RAM allocation (`3072 MB` default), cracked Java (`online-mode=false`), GeyserMC (UDP `19132`), and Floodgate (Bedrock players without Java accounts).
- **Secure GitHub OAuth**: Server-side token exchange and HTTP-only session cookies (`GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` never exposed to frontend).
- **GitHub Actions Lifecycle Control**: Select an existing repository or create a new one, commit all server files, and Start / Stop / Restart sessions via `workflow_dispatch` and cancel APIs.
- **Live Status, Remaining Runtime & Logs**: Real workflow status (`Online`, `Starting`, `Offline`), real countdown timer bounded by GitHub Actions' 6-hour hard limit, live step progress, and extracted log viewer.

## Setup

1. Create a GitHub OAuth App at <https://github.com/settings/developers>.
2. Set the Authorization Callback URL to `<YOUR_APP_URL>/auth/callback`.
3. Configure `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` in environment secrets.
4. For external Java (TCP `25565`) and Bedrock (UDP `19132`) player connectivity, add a `PLAYIT_SECRET_KEY` secret in your target GitHub repository (GitHub-hosted Ubuntu runners do not expose public inbound ports).

## Important Limits

- GitHub Actions jobs run on `ubuntu-latest` with a hard 6-hour (360-minute) maximum execution time.
- MineHost GitHub enforces `timeout-minutes: 355` and gracefully saves and stops the server before uploading a world backup artifact.
- GitHub Actions is **not** permanent 24/7 Minecraft hosting.

## Development & Tests

```bash
npm install
npm test
npm run lint
npm run build
```
