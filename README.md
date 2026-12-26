# Gem's piano

A piano practice app for the browser: learn songs from sheet music, drill scales, chords and note reading, or play freely and record it.

Open `index.html` in a browser. There is nothing to install or build.

On the hosted site, the app is stored on your device the first time you open it, so it works offline after that. Changes reach stored copies the next time they are opened with a connection, and show from the opening after that. Progress and settings are saved in the browser you play in.

- `index.html`: the whole app
- `sw.js` and `manifest.webmanifest`: offline use and Add to Home Screen. Any new file the app needs must be added to the list in `sw.js`.
- `icons/`: drawn from `icon.svg`
- `fonts/`: Figtree and Gloock, under the SIL Open Font License
