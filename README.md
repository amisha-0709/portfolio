# Portfolio

My portfolio site, live at https://amisha-0709.vercel.app

A two-deck DJ console. Each project is a record with a short film showing the problem, how it was solved and the result.

It is a static site with no build step:

- `index.html`: the page and its styles
- `data.js`: project text and links
- `films.js`, `films2.js`: the project films, drawn from time so the records can scrub them
- `app.js`: the console, controls and music
- `img/`: console renders, sleeves and film stills

To preview it, serve the folder with any static server, for example `npx http-server`.

Pushing to `main` updates the live site automatically.
