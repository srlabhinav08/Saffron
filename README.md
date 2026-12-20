# Saffron — AI cooking coach

A single-page cooking coach built for Indian kitchens: tell it what's in your kitchen (type, tap, speak, or snap a photo), answer a few quick questions (servings, time, spice, diet, cooking comfort, and your state), get matched recipes, then cook step-by-step.

## Features

- **Ingredients**: type, tap staples, voice input, or photo + optional auto-detect (uses the free Pollinations text endpoint; falls back to manual tapping if offline or blocked). 26 built-in recipes.
- **Questions**: servings, time, spice, diet, "only what I have" vs swaps, cooking comfort level (New to cooking / I cook sometimes / Confident cook), and Indian state.
- **State-wise cuisine**: choosing a state highlights dishes from that state (and its region) and adds a 🏠 filter chip.
- **Skill-aware guidance**: recipes are rated Easy / Medium / Ambitious, ranked to your comfort level, and "New to cooking" shows a beginner tip on every step.
- **Step illustrations**: simple SVG icons for prep, pan, pot, resting and plating.
- **Cook along**: live serving scaler (1–12) that rescales step amounts and the "where to find it" guide; multiple persistent timers that survive reloads and alert with sound, vibration and notification; keep-screen-awake; voice read-aloud and hands-free voice commands (next / back / repeat / timer).
- **Mid-cook photo check**: asks about amounts ("is this much garlic enough?") with scaled guides.
- **Pantry**: save what you have, remembered on this device, with "use soon / use first" badges for fresh items and "Cook from my pantry".
- **Shopping list**: add missing items from a recipe card or the whole meal plan, tick items off, share or copy.
- **Weekly meal plan**: seven days picked from your pantry and ingredients, shakable, with one-tap add-all-missing.
- **Favourites, recently cooked and star ratings**.
- **Cuisine library & open sources**: a tag index of every recipe, links to openly licensed sources, and JSON import for recipes you have rights to (with credit shown on the card).
- **Explore similar services**: a curated list (researched on GitHub and Reddit, December 2026) of other cooking/pantry apps — open-source GitHub projects, commercial web apps, India-first options and Reddit threads — so you can compare choices. Links open each service's own page; Saffron doesn't copy their data, and features, licences and pricing can change.
- **Runtime guardian (🛠 button, bottom-right)**: catches script errors, failed background actions, blocked storage, and failed AI / nearby-restaurant lookups while the app runs. It shows a plain-language health check (storage, internet, HTTPS, offline cache, location, timer alerts, voice, timers, recipe data), a log of recent problems, one-tap fixes (reload, clear timers, retry after reconnecting, reset saved data with confirmation) and a small "Ask the helper" box that answers from built-in diagnostics and adds an online AI note when connected. The problem log lasts for the browser session only and stays on the device.
- **Installable PWA**: home-screen icon, standalone launch, offline cache.

## Run locally

No build step:

- Serve the folder statically, e.g. `npx serve .` or open `index.html` via any static server.
- Files: `index.html`, `style.css`, `app.js` (recipes, state data and logic all live in `app.js`).

## Install on a phone (PWA)

Served over HTTPS (or localhost):

- **Android/Chrome & desktop:** open the URL → **Install app**, or browser menu → *Install app*.
- **iPhone/iPad (Safari):** Share → *Add to Home Screen*.

## Online AI & ordering

- **Online AI (no key):** when the browser is online, “Check my photo” and ingredient-photo detection send a small downscaled image plus your question to the free Pollinations endpoint and show the reply. When offline, or if the service fails, Saffron falls back to its built-in amount, where-to-find and doneness guides.
- **Order the missing ingredients:** for the open recipe and your chosen servings, Saffron lists only what's missing with scaled quantities and common brand examples, plus a copy-for-Blinkit button. It cannot see live Blinkit prices, stock or city availability.
- **Eat out instead:** uses your location and OpenStreetMap open data (Overpass API) to list nearby restaurants with distance, then links to Swiggy/Zomato search for menus and reviews. Ratings, menus and live delivery links come from those apps, not from Saffron. Swap the Overpass/Google-search URLs in `app.js` if you later get official API access.

## Data & privacy

Everything is stored in your browser's localStorage (picked ingredients, pantry, timers, favourites, history, shopping list, plan, imported recipes). Photos stay on the device except if you tap "Detect ingredients from photo", which sends a downscaled image to the free Pollinations endpoint; if that call fails, nothing is added and you can tap ingredients manually.

## Recipes and sources

The built-in recipe cards are short original write-ups made for this app. Saffron does not copy copyrighted cookbooks or video channels. The "Cuisine library & open sources" section links openly licensed places to learn more (Wikibooks Cookbook, Wikimedia Commons, Internet Archive, Open Food Facts) and lets you import recipes you have rights to; each item's own licence applies.
