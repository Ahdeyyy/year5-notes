# year5-notes

A static site generator for Obsidian school notes styled with the Obsidian **Baseline** theme, using **[Pele](https://pele.run/)** for Mermaid diagrams and **KaTeX** for LaTeX math, deployed via **GitHub Pages**.

## Features

- Publishes only Markdown notes with `publish: true` in YAML frontmatter
- Copies only images actually referenced by published notes
- Supports Obsidian wikilinks (`[[Note]]`, `[[Note|Alias]]`, `[[Note#Heading]]`, `[[#Heading]]`), image embeds (`![[image.png]]`), callouts (`> [!note]`), highlights (`==text==`), task lists, comments (`%%...%%`), and backlinks
- Renders Mermaid diagrams synchronously to themeable SVGs with [Pele](https://pele.run/)
- Renders inline (`$...$`) and display (`$$...$$`) LaTeX math with [KaTeX](https://katex.org/)
- Uses the Obsidian **Baseline** theme with a light/dark mode toggle
- Includes a full-text searchable index page, tag filters, and a global `Ctrl+K` quick switcher
- Folder-agnostic CLI (no local vault paths stored in the repository)

## Usage

Install dependencies:

```bash
bun install
```

Sync published notes, referenced images, and the Baseline theme from your vault, then build the HTML site:

```bash
bun run index.ts publish \
  --notes-dir /path/to/notes \
  --images-dir /path/to/images \
  --theme-dir /path/to/.obsidian/themes/Baseline
```

Or configure environment variables (`SCHOOL_NOTES_DIR`, `SCHOOL_IMAGES_DIR`, `SCHOOL_THEME_DIR`) or a shell alias (`publish-school-notes`).

Rebuild HTML from the already-synced `content/` and `theme/baseline/` folders:

```bash
bun run build
```

Preview locally:

```bash
bun run preview
```

## GitHub Pages Deployment

Push your synced `content/` and `theme/baseline/` changes to `master` (or `main`). The GitHub Actions workflow in `.github/workflows/deploy.yml` builds `dist/` with Bun and deploys it automatically to GitHub Pages (make sure **Settings → Pages → Source** is set to **GitHub Actions**).
