# 🗣️ WordWise: Learn English One Word A Day

A fun, mobile-friendly English vocabulary and speaking web app (Sunny Peach design).
Pure HTML, CSS and JavaScript, with no install and no build step.

## Features
- 3 levels: Fresher, Intermediate, Very Fluent · weekly plans of 10, 15 or 30 words
- Today's Words with meaning, example, synonyms and antonyms
- 🔊 Listen / 🐢 Slow pronunciation, and 🎤 voice check (Chrome/Edge)
- Quiz, Flash Cards, Guess the Word game, Grammar Tips & idioms
- Streak, points, progress chart, favorites
- Optional AI sentence checking and AI Chat with a **Google Gemini** key (each user adds their own in Settings)

Progress is saved in the browser (localStorage).

## Project structure
```
index.html      page shell
css/style.css   Sunny Peach theme
js/data.js      words, synonyms/antonyms, grammar tips (edit to add content)
js/app.js       app logic and screens
```

## Run locally
Open `index.html` in Chrome or Edge, or in VS Code use the **Live Server** extension
(right-click `index.html` → *Open with Live Server*).

## Deploy (GitHub Pages)
Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `root` → Save.
Your site appears at `https://<username>.github.io/<repo-name>/`.

## Tech
HTML · CSS · JavaScript · Web Speech API · Google Gemini API (optional)
