# Task Tracker

A small, responsive to-do app built with plain HTML, CSS and JavaScript (no frameworks).

## Features
- Add, complete and delete tasks
- Filter by All / Active / Done
- "Clear completed" button
- Tasks are saved in the browser (`localStorage`), so they survive a refresh
- Responsive layout: works on phones, tablets and desktops
- Keyboard friendly, with visible focus and screen-reader labels

## Tech
- **HTML5**: semantic structure (`main`, `header`, `form`, `label`)
- **CSS3**: custom properties, flexbox, mobile-first media queries
- **JavaScript (ES6)**: DOM manipulation, events, arrays (`filter`, `find`, `forEach`), `localStorage`

## Run it
1. Download or clone this repository.
2. Open `index.html` in any browser. No install needed.

## What I learned
- Keeping one `tasks` array as the single source of truth and redrawing the screen from it
- Saving and loading data with `localStorage` and `JSON`
- Making a layout work on small screens first, then adding media queries for larger ones

## Next steps
- Add a backend (Node.js + Express REST API) and a database so tasks sync across devices
- Add editing, due dates and drag-to-reorder
