<p align="center"><img src="src/assets/deeb.svg" width="160" alt="Deeb, the lexcipher wolf"></p>

<h1 align="center">lexcipher docs</h1>

<p align="center">
  How every piece of lexcipher works, how to run it, and the decision behind each design choice.<br>
  Published at <b><a href="https://lexcipher-sec.github.io/docs/">lexcipher-sec.github.io/docs</a></b>.
</p>

## Working on the docs

An [Astro Starlight](https://starlight.astro.build) site. Node.js 22 or later:

```sh
npm ci
npm run dev        # http://localhost:4321/docs/
npm run build      # the static site in dist/; fails on a broken internal link
```

- Pages: `src/content/docs/` (Markdown or MDX).
- Diagrams: `src/components/diagrams/`, hand-drawn SVG in the lexcipher style.
- Deeb's notes: `<DeebSays title="…">…</DeebSays>` (`src/components/DeebSays.astro`).
- Theme: `src/styles/lexcipher.css`.

Every pull request builds the site; `main` is published to GitHub Pages by
`.github/workflows/docs.yml`.

## Licence

Apache-2.0, like the rest of lexcipher-sec.
