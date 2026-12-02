# Ubuntu No User — Official Informational Website

Informational website for **Ubuntu No User**, an experimental AI-operated Ubuntu-based Linux distribution developed by the **Open Computing Foundation (OCF)**.

- **GitHub Organisation:** https://github.com/The-Open-Computing-Foundation
- **Source Repository:** https://github.com/The-Open-Computing-Foundation/Ubuntu-No-User
- **Official Releases:** https://github.com/The-Open-Computing-Foundation/Ubuntu-No-User/releases

---

## Project Overview

This website was redesigned from the `ubuntu.com` source archive into a standalone, purely static informational site. All Flask backend code, Canonical authentication/shop integrations, Marketo forms, external trackers, and ISO download infrastructure have been removed.

### Included Pages

| Route | File | Description |
| :--- | :--- | :--- |
| `/` | `index.html` | Homepage introducing Ubuntu No User, Qwen AI, the visible AI cursor, Ubuntu 26.10 foundation, and development status |
| `/about/` | `about/index.html` | Project philosophy, Open Computing Foundation background, and relationship with upstream Ubuntu |
| `/features/` | `features/index.html` | Intended operating-system capabilities clearly distinguished from finalized release features |
| `/how-it-works/` | `how-it-works/index.html` | Execution architecture diagram (`USER -> AI PROMPT -> QWEN -> COMPUTER-USE ENGINE -> UBUNTU DESKTOP`) |
| `/technology/` | `technology/index.html` | Core technical stack (Ubuntu 26.10, GNOME 51, Qwen, Linux, systemd, APT, AT-SPI) |
| `/security/` | `security/index.html` | Security and privacy philosophy (least privilege, process isolation, local inference, prompt-injection defense, emergency recovery) |
| `/development/` | `development/index.html` | Active development overview and restrained engineering stages |
| `/faq/` | `faq/index.html` | Frequently asked questions |
| `/community/` | `community/index.html` | Links to the Open Computing Foundation GitHub organisation, repository, and issue tracker |
| `/releases/` & `/download/` | `releases/index.html`, `download/index.html` | Release information redirecting visitors to GitHub Releases |
| `/404.html` | `404.html` | Static 404 error page |

---

## Local Development & Preview

No backend server, database, Node.js runtime, or build step is required to preview or serve this website.

Using Python's built-in HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

---

## Static Deployment (GitHub Pages / Static Hosts)

1. Extract `Ubuntu-No-User-Website.zip`.
2. Upload the contents of the extracted directory (`index.html`, page subdirectories, `404.html`, and `static/`) to your static web host or push them to the `main` / `gh-pages` branch of your GitHub repository.
3. For GitHub Pages, open **Settings -> Pages**, select the branch and root folder (`/`), and save.
4. Ensure your static host serves `404.html` for missing routes (supported automatically by GitHub Pages, Netlify, Cloudflare Pages, and Nginx).

---

## Trademark & Independence Notice

Ubuntu No User is an independent project developed by the Open Computing Foundation. It is not affiliated with, endorsed by, or officially supported by Canonical Ltd. Ubuntu is a registered trademark of Canonical Ltd.
