# OutputLab

Prayer and recitation, habits and sleep, diary, focus timer, schedule — one app, all data on the device.

This is the Claude artifact packaged as a real website you can host. `src/App.jsx` is unchanged from the
artifact, so you can re-paste a newer version over it any time without touching anything else.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build it

```bash
npm run build      # output lands in dist/
npm run preview    # serve dist/ locally to check it before deploying
```

## Publish

Pick one. All three are free for a project this size.

**Netlify Drop — no account, no git, about a minute**
Run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop. You get a live URL
immediately. Good for testing on your phone before committing to anything.

**Vercel or Netlify from GitHub — redeploys on every push**
Push this folder to a GitHub repo, then import it. Both detect Vite automatically; if asked, the build
command is `npm run build` and the output directory is `dist`.

**GitHub Pages — push once, it publishes itself**
A workflow at `.github/workflows/deploy.yml` is already included. To use it:

1. Create a new repository on GitHub and push this folder to the `main` branch.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push anything. The Actions tab shows the build; when it's green your site is at
   `https://<your-username>.github.io/<repo-name>/`.

The workflow sets Vite's base path from the repo name automatically, so assets resolve correctly in a
subdirectory. If you later point a custom domain at it, add a repository variable named `BASE_PATH` with
the value `/`.

## Installing it on a phone

The build includes a web app manifest and a service worker, so it installs like a native app:

- **Android / Chrome** — open the site, menu → *Add to Home screen*
- **iPhone / Safari** — open the site, Share → *Add to Home Screen*

It then opens full screen with no browser chrome, keeps working offline, and uses the icon in `public/`.

## Two things to know before sharing the link

**Data lives in one browser on one device.** There's no server. Everything sits in that browser's
localStorage under the `outputlab:` prefix. It does not sync between your phone and your laptop, and
clearing site data or "clear browsing history including cookies" erases it. Two people opening the same
URL get two entirely separate, private copies — nobody can see anybody else's records.

**The sign-in is a lock on a local file, not real authentication.** The password is obfuscated, not
encrypted, and anyone with developer tools open on that device could read it. That's fine for a personal
app on your own phone. If you ever want real accounts, sync, or to hold other people's data, that needs a
backend — Supabase is the shortest path, and `store` in `App.jsx` is the only place that would change.

## Changing the icon

`public/favicon.svg` is the source. After editing it, regenerate the PNGs:

```bash
npm i --no-save sharp
node -e "const s=require('sharp'),f=require('fs'),b=f.readFileSync('public/favicon.svg');
s(b,{density:600}).resize(192,192).png().toFile('public/icon-192.png');
s(b,{density:600}).resize(512,512).png().toFile('public/icon-512.png');
s(b,{density:600}).resize(180,180).png().toFile('public/apple-touch-icon.png');"
```

The maskable icon (`icon-maskable-512.png`) is the mark on a solid tile with padding, so Android can crop
it to whatever shape the launcher uses without clipping the artwork.
