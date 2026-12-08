# Archived static site

This is the previous single-page portfolio: `index.html`, `style.css`, the Fragments canvas script, and the MEMS simulator. The wording, links, embeds, and animation are unchanged.

## View it

Open `legacy-static/index.html` from the repository root in a browser. Images and PDFs live in `public/`, and this page reaches them with relative links such as `../public/imgs/…`.

From the repository root you can also serve the whole tree:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/legacy-static/index.html.

`mems-simulator.html` and `fragments-title.js` stay in this folder, next to the page that loads them. The Next.js app serves the simulator from `public/mems-simulator.html`, which points at this copy.
