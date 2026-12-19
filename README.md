# Saffron — AI cooking coach

Saffron helps you decide what to cook from the ingredients you have. Type ingredients, tap pantry staples, or add a photo; answer quick questions about servings, time, spice, diet, and ingredient swaps; then choose a matching recipe and cook along with clear steps, amount and storage guidance, timers, a short animated tour, and mid-cook checks.

The app includes built-in recipes and amount guides and works without an API key. Photos stay on your device in this version. The optional API-key field is stored only in your browser's `localStorage`.

## Run locally

No build step or API key is required. Serve this folder from a local web server:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. You can also use any static file server.

## Deploy with GitHub Pages

1. Push these files to the root of a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open the HTTPS URL GitHub Pages provides (usually `https://YOUR-USERNAME.github.io/saffron/`).

All app, manifest, icon, and service-worker paths are relative, so the app also works when hosted in a repository subpath. HTTPS (or localhost during development) is required for service workers and installation.

## Install on Android

Open the HTTPS GitHub Pages URL in Chrome. Tap **Install app** if it appears, or use Chrome's menu and choose **Install app** or **Add to Home screen**.

## Add to the Home Screen on iPhone

Open the HTTPS URL in Safari, tap **Share**, then choose **Add to Home Screen**.

After the first successful load, the service worker caches the app files for offline use.

## API keys and safety

**No API key is required.** Built-in recipes, ingredient matching, amount guides, and cooking steps work without one. The optional key field stores a value only in this browser's `localStorage`; it is not included in this repository.

**Never commit a real API key** to GitHub, source files, screenshots, or public issues. Anyone who can see it could use it.
