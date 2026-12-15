# Wedding train invitation · Oluwafemi & Oluwatoyosi

An animated invitation link for the bride's and groom's trains. It opens on a kraft envelope tied with twine and fastened with a copper medallion. When the guest taps the medallion, it spins away, butterflies fly out and the card rises. The guest types their first name and picks Team Bride or Team Groom, then gets a personal letter with music, glowing lights and falling petals.

Built with **React 18 + Vite**. There's no backend and no database, so it's free to host.

---

## What's in the project

```
wedding-invite/
├─ index.html              ← page title + WhatsApp link preview tags
├─ package.json            ← project scripts and libraries
├─ vite.config.js
├─ public/
│  ├─ music.mp3            ← background song (swap for your own)
│  ├─ preview.jpg          ← picture shown when the link is shared
│  └─ favicon.svg
└─ src/
   ├─ config.js            ← ★ ALL names, letters and wording live here
   ├─ App.jsx              ← the flow: envelope → welcome → letter
   ├─ effects.js           ← butterflies, sparkles, light burst, petals
   ├─ useMusic.js          ← music start, fade-in and mute
   ├─ svgDefs.js           ← medallion, butterfly wing, emblem, flowers
   ├─ index.css            ← all styling and animations
   └─ components/
      ├─ Envelope.jsx      ← envelope, twine, bow, medallion
      ├─ Welcome.jsx       ← "Hello there!" name + team form
      ├─ Letter.jsx        ← the personal letter
      ├─ GlowLights.jsx    ← twinkling lights and hearts
      ├─ MuteButton.jsx
      └─ SvgDefs.jsx
```

**To change any wording, edit `src/config.js` only.**

---

## The full flow: from nothing to a live link

### Step 1 · Install the tools (one time)

| Tool | Where to get it | Check it worked |
|---|---|---|
| Node.js 20 LTS (or newer) | https://nodejs.org → "LTS" | `node -v` shows v20 or higher |
| Git | https://git-scm.com/downloads | `git --version` |
| VS Code (editor, optional) | https://code.visualstudio.com | |
| GitHub account | https://github.com/signup | |
| Vercel account | https://vercel.com/signup → "Continue with GitHub" | |

On Windows, run the commands below in **Git Bash** or **PowerShell**. On a Mac, use **Terminal**.

### Step 2 · Run it on your computer

Unzip the project, then open a terminal in the `wedding-invite` folder:

```bash
cd path/to/wedding-invite
npm install          # downloads React and Vite (about 1 minute, first time only)
npm run dev          # starts a local preview
```

Open the address it prints (usually **http://localhost:5173**) and tap through the invitation.
To try it on your phone, connect the phone to the same Wi-Fi and run `npm run dev -- --host`. Then open the `Network:` address it prints.

Press `Ctrl + C` in the terminal to stop it.

### Step 3 · Make your changes

- **Wording, names, letters:** `src/config.js`
- **Music:** replace `public/music.mp3` with your song and keep the same file name. An MP3 of a few MB is fine.
- **Colours:** the variables at the top of `src/index.css` (`--kraft`, `--copper`, `--ink` …). Team Bride's pink is under `.paper.bride`.

Save, and the preview in your browser updates instantly.

### Step 4 · Create the GitHub repository

1. Go to https://github.com/new
2. **Repository name:** `wedding-invite` (or any name you like)
3. Choose **Private** if you don't want people to see the code. Vercel works with private repos.
4. **Don't** tick "Add a README", ".gitignore" or "license", because the project already has them.
5. Click **Create repository**. Leave the page open, since it shows your repo address.

### Step 5 · Push your code to GitHub

In the terminal, inside the `wedding-invite` folder (replace `YOUR-USERNAME`):

```bash
git init
git add .
git commit -m "Wedding invitation: first version"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/wedding-invite.git
git push -u origin main
```

The first time, Git asks you to sign in to GitHub. A browser window opens, so just approve it.
If it asks for a password in the terminal, use a **Personal Access Token**: GitHub → Settings → Developer settings → Personal access tokens → Generate new token (classic) → tick `repo` → copy it and paste it as the password.

*Shortcut if you have the GitHub CLI (`gh`):* `gh repo create wedding-invite --private --source=. --push`

Refresh the GitHub page and you should see all your files.

### Step 6 · Go live on Vercel (free)

1. Go to https://vercel.com/new
2. Under **Import Git Repository**, find `wedding-invite` and click **Import**.
   (If it isn't listed, click "Adjust GitHub App Permissions" and give Vercel access to the repo.)
3. Vercel detects **Vite** automatically. Check that it shows:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy** and wait about 1 minute.
5. You get a live link like **`https://wedding-invite-abc123.vercel.app`** 🎉

**Nicer address:** in Vercel open your project → **Settings → Domains**. You can change it to something like `femi-and-toyosi.vercel.app` if that name is free, or add a domain you own (for example `femiandtoyosi.com`, about $10–15 a year from Namecheap or GoDaddy). Vercel shows you the DNS records to add.

### Step 7 · Turn on the WhatsApp link preview

Once you know your live address, open `index.html` and replace `YOUR-SITE-URL` in this line:

```html
<meta property="og:image" content="https://YOUR-SITE-URL/preview.jpg" />
```

with your real address, for example `https://femi-and-toyosi.vercel.app/preview.jpg`. Then push the change (see Step 8).
When the link is shared, WhatsApp shows the envelope picture with "I have a message for you".
WhatsApp remembers previews, so test with a fresh link or add `?v=2` to the end of the link.

### Step 8 · Making changes after it's live

Every time you push to GitHub, Vercel rebuilds and updates the live link automatically:

```bash
git add .
git commit -m "Update the groom's letter"
git push
```

Wait about a minute and refresh the live link.

### Step 9 · Share it

Send the one link to everyone in both trains. Each guest types their own name and picks their team, so the same link works for everybody.

---

## Alternative host: Netlify

1. https://app.netlify.com → **Add new site → Import an existing project → GitHub** → pick `wedding-invite`.
2. Build command: `npm run build` · Publish directory: `dist` → **Deploy**.
3. You get a link like `https://wedding-invite.netlify.app`. You can rename it under Site configuration → Change site name.

---

## Good to know

- **Music only starts after the tap.** Phones and browsers block sound until the person touches the page. The medallion tap counts as that touch, so the song fades in as the envelope opens. The speaker button in the corner mutes it.
- **Music rights.** `public/music.mp3` is the background music from Oluwatoyosi's video. If that's a commercial song, it may be copyrighted. Swapping in a royalty-free track or one you have the rights to keeps you safe.
- **Fonts** come from Google Fonts (Pinyon Script and Cormorant Garamond) and load automatically online.
- **Reduced motion.** Guests whose phones have "reduce motion" turned on get the invitation without the butterflies and petals.
- **Nothing is stored.** The guest's name and "Yes, I will!" stay on their own screen. If you'd like to *collect* who said yes, that needs a small form service or database. Ask if you want that added.

## Troubleshooting

| Problem | Fix |
|---|---|
| `npm: command not found` | Install Node.js (Step 1), then close and reopen the terminal. |
| `git push` says "rejected" | You probably ticked "Add a README" on GitHub. Run `git pull origin main --allow-unrelated-histories`, then `git push`. |
| Vercel build fails | Run `npm run build` on your computer. It shows the same error with the file and line. |
| No music on iPhone | Check the side silent switch is off. Music starts only after tapping the medallion. |
| Old version still showing | Hard refresh the page (pull down on mobile), or wait for Vercel's deploy to say "Ready". |
