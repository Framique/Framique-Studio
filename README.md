# FRAMIQUE website

The FRAMIQUE website: Frame Editor and FrameFlow. This repository is public, so keep nothing secret in it.

- `site/` is everything that goes online:
  - `index.html`: the whole one-page site
  - `404.html`: shown for a wrong address
  - `assets/`: logo, app icon, tagline, the share picture (`share.png`), the site's script (`site.js`) and the Archivo font (`fonts/`, with its licence)
  - `_headers`: security and caching rules
  - `robots.txt` and `sitemap.xml`: for search engines

## Hosting

Hosted on Cloudflare Pages, connected to this repository. Settings:

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | None |
| Build command | empty |
| Build output directory | `site` |

Every change saved to `main` goes live by itself. Files in `assets/` are remembered for a week, so when you change `site.js`, also raise the number in `site.js?v=2` in `index.html`.

## Security rules

`site/_headers` only lets the page run its own script (`assets/site.js`), plus Cloudflare's visitor counter (Web Analytics), and load its own files. The other outside addresses it may use are the FrameFlow release file on `raw.githubusercontent.com`, for the "What's new" box, and the FRAMIQUE database (`supabase.co`), which adds up daily visits and download clicks for the admin panel. If you add a script, font or picture from another website, add its address to the `Content-Security-Policy` line, or it will be blocked.
