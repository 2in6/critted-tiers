# Hosting Critted Tiers on critted.net

Free, forever, no card required. The site is pure static files, which is what makes this possible.

**Stack:** GitHub (stores the code) -> Cloudflare Pages (builds and serves it) -> critted.net
(already on Cloudflare, so DNS wires itself up).

Steps 1 and 2 are already done on this machine.

---

## What is already done

- Git 2.55 installed
- Repo initialised at `D:\Critted Tiers` on branch `main`
- First commit created with all 11 site files
- `.gitignore` excludes `test.txt` and editor cruft
- `_headers` tells Cloudflare never to cache `data/*`, so a ranking change is live immediately

---

## 1. Create the GitHub repo

1. Sign in at **https://github.com** (make an account if you have not).
2. Click **+** top right -> **New repository**.
3. Repository name: `critted-tiers`
4. Leave it **Public**. Private works too, Cloudflare can read it either way.
5. **Do not** tick "Add a README", "Add .gitignore" or "Choose a license". The repo must be
   empty or the first push will be rejected.
6. Click **Create repository**.

GitHub then shows you a URL like `https://github.com/YOURNAME/critted-tiers.git`. Keep it.

---

## 2. Push the code

Open a **new** PowerShell window in `D:\Critted Tiers` (new, so it picks up Git on the PATH):

```powershell
git remote add origin https://github.com/YOURNAME/critted-tiers.git
git push -u origin main
```

Replace `YOURNAME`. A browser window opens asking you to authorise Git for Windows. Approve it.
That happens once; after this, pushes are silent.

Confirm it worked by refreshing the GitHub page. You should see all the files.

---

## 3. Connect Cloudflare Pages

1. Go to **https://dash.cloudflare.com** and sign in.
2. Left sidebar -> **Compute (Workers & Pages)** -> **Create** -> **Pages** tab ->
   **Connect to Git**.
3. Click **Connect GitHub**, authorise Cloudflare, and pick `critted-tiers`.
4. On the build settings screen:

   | Field | Value |
   |-------|-------|
   | Project name | `critted-tiers` |
   | Production branch | `main` |
   | Framework preset | **None** |
   | Build command | **leave empty** |
   | Build output directory | `/` |

   There is no build step. If you set a build command it will fail.

5. Click **Save and Deploy**. It takes about 30 seconds.

You now have a live site at `critted-tiers.pages.dev`. Open it and check the board loads.

---

## 4. Point critted.net at it

Because critted.net is already on Cloudflare, this is the easy path. No nameserver changes, no
DNS records to type by hand.

1. In your Pages project -> **Custom domains** tab -> **Set up a custom domain**.
2. Type `critted.net` -> **Continue**.
3. Cloudflare sees the domain is on your account and offers to add the DNS record itself.
   Click **Activate domain**.
4. Repeat for `www.critted.net` so both work.

SSL is issued automatically. Give it 1 to 5 minutes, then load **https://critted.net**.

If it does not resolve immediately that is normal DNS propagation. It is usually under a minute
on Cloudflare, occasionally longer.

---

## 5. Updating the site from now on

Every push to `main` redeploys automatically in roughly 30 seconds.

```powershell
git add -A
git commit -m "Update rankings"
git push
```

To change rankings you only touch `data/players.json`. To change scoring, titles, tier colours,
kits or nav links you only touch `data/config.json`. Neither needs a code change.

Cloudflare keeps every previous deployment, so if a change breaks something:
**Pages project -> Deployments -> the last good one -> Rollback**.

---

## What this costs

| Item | Cost |
|------|------|
| Cloudflare Pages | Free. Unlimited bandwidth, 500 builds/month |
| Cloudflare DNS + SSL | Free |
| GitHub repo | Free, public or private |
| critted.net | Whatever you already pay your registrar, roughly 10-15 USD/year |

Nothing here has a trial that expires or a card on file. The only recurring cost is the domain.

The 500 builds/month limit is the only ceiling worth knowing: that is 500 pushes. If a Discord
bot ever commits ranking changes automatically, batch them rather than committing once per
tier change.

---

## Things worth doing later

- **Favicon.** There is none, so browsers show a blank tab icon. `minecraft_title.png` is
  1024x207 and too wide to use directly; it needs a square crop.
- **robots.txt and a social preview image.** Only matters once the site is public and being
  shared in Discord, where an OG image makes links look far better.
- **Preview deployments.** Cloudflare builds every branch to its own URL. Push work to a
  `dev` branch to check it before it hits critted.net.

---

## Troubleshooting

**Push rejected, "updates were rejected"** - the GitHub repo was not empty. Run
`git pull --rebase origin main` then push again.

**Cloudflare build fails** - almost always a build command that should not be there. Settings ->
Builds & deployments -> clear the build command, set output directory to `/`, retry.

**Site loads but the board is empty** - `data/*.json` failed to parse. Open the browser console
(F12). Validate the JSON before pushing.

**Custom domain stuck on "Verifying"** - confirm critted.net is in the same Cloudflare account
as the Pages project. If it is on a different account, remove it there first.

**Changes not showing** - hard refresh with Ctrl+F5. `_headers` prevents `data/*` caching, but
`assets/*` is cached for 5 minutes.
