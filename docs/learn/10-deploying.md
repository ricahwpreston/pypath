# Step 10: Putting PyPath online

## What happens from a change to a live site

```mermaid
flowchart LR
  A["You edit a file<br/>(VS Code or github.com)"] --> B["git push / Commit changes"]
  B --> C["GitHub stores the new version"]
  C --> D["Vercel notices the change"]
  D --> E["Vercel runs npm run build<br/>(copies Python, packs the site)"]
  E --> F["New version is live<br/>about a minute later"]
```

- **GitHub** keeps every version of the code, like a history of saves you can go back to.
- **Vercel** watches the repository. Each time `main` changes, it builds the site and publishes it. Changes on other branches get their own **preview** address, so you can check them before they go live.
- `vercel.json` tells Vercel to send every address (like `/learn/01-python-basics/06-loops`) to the app, so refreshing a lesson page doesn't show a 404.

PyPath is a **static site**: just files, no server. That's why it's free on Vercel's Hobby plan and why it keeps working with no maintenance.

## Branches, in one paragraph

A **branch** is a separate line of work. The build happened on `phase-1`, so `main` stayed clean until everything was checked. Merging `phase-1` into `main` is the moment the work becomes "official" and goes live.

## Your turn (optional, about 15 minutes)

Once the site is live:

1. On github.com, open `content/units/00-start-here/lessons/01-how-pypath-works.md`.
2. Click the pencil icon, change one word in "Why this matters", and click **Commit changes**.
3. Open your Vercel dashboard and watch the new deployment build.
4. Refresh the live lesson. Your change is there.
5. In VS Code, use **Source Control → Sync** so your laptop gets the change too.
