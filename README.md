# Murder Meatball — Install Playbook (Web App)

A small Node/Express app that serves the Murder Meatball install playbook: the
interactive Install Hub (self-contained, with embedded photos), served directly
at `/`, plus the Environmentals & Finishes reference PDF (linked from the hub's
Overview) and the raw process-shot photos as downloadable source material.

## Project layout

```
.
├── server.js          # Express static server (gzip + range requests)
├── package.json       # start script + deps
├── railway.json       # Railway build/deploy config
└── public/            # everything served at the site root
    ├── index.html     # the Install Hub (served at /)
    ├── Meatball_Environmentals_and_Finishes.pdf   # reference doc
    └── Process shots/ # raw source photos + walkthrough video
```

## Run locally

```bash
npm install
npm start
# open http://localhost:3000
```

The port is taken from `$PORT` (Railway sets this automatically), defaulting to
`3000`.

## Deploy

The app is plain Node — any host that runs `npm install && npm start` works.

### GitHub + Railway (auto-deploy)

1. Push this repo to GitHub.
2. In Railway: **New Project → Deploy from GitHub repo** and pick this repo.
3. Railway detects Node via `package.json`, runs `npm install`, then `npm start`
   (see `railway.json`). It injects `$PORT` and runs the `/healthz` check.
4. Under the service's **Settings → Networking**, generate a public domain.

Every push to the deploy branch then redeploys automatically.

## Notes

- The Install Hub embeds its own images as base64, so it renders without the
  `Process shots/` folder. That folder (~970 MB of raw source photos plus a
  walkthrough `.mp4`) is included as downloadable source material.
- This site is fully public — no authentication. Don't commit anything that
  shouldn't be on the open web.
