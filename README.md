# Sacred Words — Quotes for Every Season

A responsive, mobile-first web app that lets you discover meaningful quotes from the **Bible** and **Harry Potter** filtered by emotional themes.

## Features

- 🏷️ **Theme tags** — select one or many (Hope, Love, Courage, Wisdom, Grief, Friendship, Faith, Perseverance, Peace, Forgiveness, Fear, Light)
- 📖 **Toggle sources** — switch between the Bible and Harry Potter with one tap
- 👆 **Swipe / drag** — swipe on mobile or drag on desktop to navigate between quotes
- ⌨️ **Keyboard** — use ← → arrow keys to navigate
- 🌅 **Beautiful themes** — warm gold palette for Bible, magical purple for Harry Potter
- ♿ **Accessible** — semantic HTML, ARIA labels, keyboard navigation, `prefers-reduced-motion` support

## Live Site

Once GitHub Pages is enabled, the site will be available at:
`https://<your-username>.github.io/aiPlay/`

## Enabling GitHub Pages

1. Go to the repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Source**, select **Deploy from a branch**
4. Choose **main** branch and **/ (root)** folder
5. Click **Save**
6. Wait ~60 seconds, then visit the URL shown at the top of the Pages settings

## Local Development

No build tools required — open `index.html` directly in any browser, or use a simple local server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## File Structure

```
index.html   — Main page
style.css    — All styles (Bible gold & Harry Potter purple themes)
data.js      — Quote data (Bible + Harry Potter, organised by theme)
app.js       — App logic (filtering, carousel, swipe, toggle)
.nojekyll    — Disables Jekyll so GitHub Pages serves the files as-is
```

