/**
 * Obsidian base CSS tokens loaded BEFORE Obsidian Baseline theme.css so all
 * Baseline theme variables resolve identically to Obsidian itself.
 */
export const OBSIDIAN_BASE_CSS = `/* Obsidian base variable defaults for standalone web rendering */
:root {
  --accent-h: 230;
  --accent-s: 88%;
  --accent-l: 66%;
  --font-default: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --font-monospace-default: "JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --font-interface: var(--font-interface-theme, Inter), var(--font-default);
  --font-text: var(--font-text-theme, Inter), var(--font-default);
  --font-monospace: var(--font-monospace-default);
  --font-text-size: 16px;
  --line-height-normal: 1.65;
  --line-height-tight: 1.35;
  --font-thin: 200;
  --font-extralight: 300;
  --font-light: 300;
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
  --radius-s: 4px;
  --radius-m: 8px;
  --radius-l: 12px;
  --radius-xl: 16px;
  --file-line-width: 780px;
}

.theme-light {
  color-scheme: light;
  --mono-rgb-0: 255, 255, 255;
  --mono-rgb-100: 0, 0, 0;
  --mono-0: #ffffff;
  --mono-100: #000000;
  --background-primary: var(--color-base-00, #fdfdfd);
  --background-primary-alt: var(--color-base-10, #f8f8f8);
  --background-secondary: var(--color-base-20, #f5f5f5);
  --background-secondary-alt: var(--color-base-25, #f2f2f2);
  --background-modifier-border: var(--color-base-30, #ebebeb);
  --background-modifier-border-hover: var(--color-base-35, #e4e4e4);
  --background-modifier-border-focus: var(--color-base-40, #d7d7d7);
  --text-normal: var(--color-base-100, #222222);
  --text-muted: var(--color-base-70, #666666);
  --text-faint: var(--color-base-60, #888888);
  --interactive-accent: #4c64e6;
  --interactive-accent-hover: #3d54d4;
  --text-accent: #4c64e6;
  --text-accent-hover: #364bc4;
  --text-on-accent: #ffffff;
  --text-highlight-bg: rgba(255, 208, 0, 0.35);
}

.theme-dark {
  color-scheme: dark;
  --mono-rgb-0: 0, 0, 0;
  --mono-rgb-100: 255, 255, 255;
  --mono-0: #000000;
  --mono-100: #ffffff;
  --background-primary: var(--color-base-00, #161616);
  --background-primary-alt: var(--color-base-10, #181818);
  --background-secondary: var(--color-base-20, #1c1c1c);
  --background-secondary-alt: var(--color-base-25, #222222);
  --background-modifier-border: var(--color-base-30, #292929);
  --background-modifier-border-hover: var(--color-base-35, #303030);
  --background-modifier-border-focus: var(--color-base-40, #383838);
  --text-normal: #e3e3e3;
  --text-muted: var(--color-base-70, #9a9a9a);
  --text-faint: var(--color-base-60, #6e6e6e);
  --interactive-accent: #5c75f5;
  --interactive-accent-hover: #748af7;
  --text-accent: #7e94ff;
  --text-accent-hover: #9eb0ff;
  --text-on-accent: #ffffff;
  --text-highlight-bg: rgba(255, 208, 0, 0.24);
}
`;

/**
 * Main site stylesheet loaded AFTER Baseline theme.css.
 * Builds a clean, Baseline-authentic reading & study experience on top of
 * Baseline's exact color tokens, shadows, callout palette, and code palette.
 */
export const SITE_CSS = `/* Reset & Base Layout */
*, *::before, *::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 76px;
  font-size: 16px;
  overflow-x: clip;
}

body {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  overflow-x: clip !important;
  overflow-y: visible !important;
  font-family: var(--font-text);
  font-size: var(--font-text-size);
  line-height: var(--line-height-normal);
  background-color: var(--background-primary);
  color: var(--text-normal);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  user-select: text !important;
}

body.accented-interface.theme-dark {
  --interactive-accent: #5c75f5;
  --interactive-accent-hover: #748af7;
  --text-accent: #7e94ff;
  --text-accent-hover: #a1b2ff;
  --background-primary: var(--color-base-00);
  --background-primary-alt: var(--color-base-10);
  --background-secondary: var(--color-base-20);
  --background-secondary-alt: var(--color-base-25);
  --background-modifier-border: var(--color-base-30);
}

body.accented-interface.theme-light {
  --interactive-accent: #4c64e6;
  --interactive-accent-hover: #3d54d4;
  --text-accent: #4259d6;
  --text-accent-hover: #2f44b8;
  --background-primary: var(--color-base-00);
  --background-primary-alt: var(--color-base-10);
  --background-secondary: var(--color-base-20);
  --background-secondary-alt: var(--color-base-25);
  --background-modifier-border: var(--color-base-30);
}

a {
  color: var(--text-accent);
  text-decoration: none;
  transition: color var(--anim-duration-fast, 160ms) ease;
}

a:hover {
  color: var(--text-accent-hover);
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* Pele Mermaid SVG Theme Integration (adapts automatically to light/dark!) */
.pele {
  --pele-bg: var(--background-primary-alt);
  --pele-fg: var(--text-normal);
  --pele-muted: var(--text-muted);
  --pele-line: var(--color-base-70);
  --pele-surface: var(--background-secondary);
  --pele-surface-alt: var(--background-secondary-alt);
  --pele-border: var(--color-base-40);
  --pele-accent: var(--interactive-accent);
  --pele-font: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --pele-font-mono: var(--font-monospace);
  --pele-mono: var(--font-monospace);
  --pele-radius: 6px;
  --pele-series-1: var(--color-blue);
  --pele-series-2: var(--color-purple);
  --pele-series-3: var(--color-cyan);
  --pele-series-4: var(--color-green);
  --pele-series-5: var(--color-orange);
  --pele-series-6: var(--color-pink);
  --pele-series-7: var(--color-yellow);
  --pele-series-8: var(--color-red);
}

.pele .pele-cluster-label {
  font-size: 14.5px;
}

/* Top Navigation Bar */
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  height: 56px;
  background: color-mix(in srgb, var(--background-primary) 86%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--background-modifier-border);
}

.site-header-inner {
  max-width: 1440px;
  height: 100%;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.site-brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: var(--text-normal);
  font-weight: 600;
  font-size: 15px;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.site-brand:hover {
  color: var(--text-normal);
  text-decoration: none;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: color-mix(in srgb, var(--interactive-accent) 16%, transparent);
  color: var(--text-accent);
  border: 1px solid color-mix(in srgb, var(--interactive-accent) 30%, transparent);
}

.header-crumb {
  color: var(--text-faint);
  font-size: 13px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-crumb-title {
  color: var(--text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 34px;
  padding: 0 10px;
  border-radius: var(--radius-m);
  border: 1px solid var(--background-modifier-border);
  background: var(--background-secondary);
  color: var(--text-muted);
  font-family: var(--font-interface);
  font-size: 13px;
  cursor: pointer;
  transition: background var(--anim-duration-fast, 160ms) ease,
              color var(--anim-duration-fast, 160ms) ease,
              border-color var(--anim-duration-fast, 160ms) ease;
}

.icon-btn:hover {
  background: var(--background-secondary-alt);
  color: var(--text-normal);
  border-color: var(--background-modifier-border-hover);
}

.search-trigger-btn {
  padding: 0 12px;
  min-width: 180px;
  justify-content: space-between;
}

.search-trigger-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.kbd {
  font-family: var(--font-monospace);
  font-size: 11px;
  padding: 1px 5px;
  border-radius: 4px;
  border: 1px solid var(--background-modifier-border);
  background: var(--background-primary);
  color: var(--text-faint);
}

.mobile-nav-btn {
  display: none;
}

/* Index Page */
.index-container {
  max-width: 1080px;
  margin: 0 auto;
  padding: 40px 24px 80px;
}

.index-hero {
  margin-bottom: 28px;
}

.index-hero h1 {
  margin: 0 0 8px;
  font-size: clamp(1.75rem, 3.2vw, 2.35rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.2;
}

.index-subtitle {
  margin: 0;
  color: var(--text-muted);
  font-size: 15px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  align-items: center;
}

.stat-dot {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.search-panel {
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.search-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input-icon {
  position: absolute;
  left: 14px;
  color: var(--text-faint);
  pointer-events: none;
  display: flex;
}

.search-input {
  width: 100%;
  height: 46px;
  padding: 0 76px 0 42px;
  border-radius: var(--radius-l);
  border: 1px solid var(--background-modifier-border);
  background: var(--background-secondary);
  color: var(--text-normal);
  font-family: var(--font-interface);
  font-size: 15px;
  outline: none;
  box-shadow: var(--shadow-s);
  transition: border-color var(--anim-duration-fast, 160ms) ease,
              box-shadow var(--anim-duration-fast, 160ms) ease,
              background var(--anim-duration-fast, 160ms) ease;
}

.search-input::placeholder {
  color: var(--text-faint);
}

.search-input:focus {
  border-color: var(--interactive-accent);
  background: var(--background-primary-alt);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--interactive-accent) 20%, transparent);
}

.search-clear-btn {
  position: absolute;
  right: 12px;
  height: 26px;
  padding: 0 8px;
  border: 1px solid var(--background-modifier-border);
  border-radius: 6px;
  background: var(--background-primary);
  color: var(--text-muted);
  font-size: 12px;
  cursor: pointer;
  display: none;
}

.search-clear-btn.visible {
  display: inline-flex;
  align-items: center;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  align-items: center;
}

.filter-chip {
  height: 28px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--background-modifier-border);
  background: var(--background-secondary);
  color: var(--text-muted);
  font-family: var(--font-interface);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--anim-duration-fast, 160ms) ease;
}

.filter-chip:hover {
  color: var(--text-normal);
  border-color: var(--background-modifier-border-hover);
  background: var(--background-secondary-alt);
}

.filter-chip.active {
  background: color-mix(in srgb, var(--interactive-accent) 18%, transparent);
  color: var(--text-accent);
  border-color: color-mix(in srgb, var(--interactive-accent) 45%, transparent);
}

.search-status {
  font-size: 13px;
  color: var(--text-muted);
  min-height: 20px;
}

/* Note Cards Grid */
.notes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 14px;
}

.note-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 20px;
  border-radius: var(--radius-l);
  border: 1px solid var(--background-modifier-border);
  background: var(--background-secondary);
  color: var(--text-normal);
  text-decoration: none !important;
  box-shadow: var(--shadow-s);
  transition: transform var(--anim-duration-fast, 160ms) ease,
              border-color var(--anim-duration-fast, 160ms) ease,
              background var(--anim-duration-fast, 160ms) ease;
}

.note-card:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--interactive-accent) 55%, var(--background-modifier-border));
  background: var(--background-secondary-alt);
}

.note-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.note-card-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.35;
  color: var(--text-normal);
  letter-spacing: -0.01em;
}

.note-card-badges {
  display: flex;
  gap: 5px;
  flex-shrink: 0;
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.4;
  border: 1px solid var(--background-modifier-border);
  background: var(--background-primary);
  color: var(--text-muted);
}

.badge-ai {
  color: var(--color-purple);
  border-color: color-mix(in srgb, var(--color-purple) 35%, transparent);
  background: color-mix(in srgb, var(--color-purple) 12%, transparent);
}

.badge-complete {
  color: var(--color-green);
  border-color: color-mix(in srgb, var(--color-green) 35%, transparent);
  background: color-mix(in srgb, var(--color-green) 12%, transparent);
}

.badge-progress {
  color: var(--color-orange);
  border-color: color-mix(in srgb, var(--color-orange) 35%, transparent);
  background: color-mix(in srgb, var(--color-orange) 12%, transparent);
}

.note-card-excerpt {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--text-muted);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.note-card-snippet {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--text-muted);
  padding: 8px 10px;
  border-radius: var(--radius-m);
  background: var(--background-primary);
  border: 1px solid var(--background-modifier-border);
}

.note-card-snippet mark,
.search-modal-snippet mark {
  background: color-mix(in srgb, var(--interactive-accent) 28%, transparent);
  color: var(--text-normal);
  padding: 0 2px;
  border-radius: 3px;
}

.note-card-headings {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.heading-hit {
  font-size: 11.5px;
  padding: 2px 7px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--interactive-accent) 12%, transparent);
  color: var(--text-accent);
  border: 1px solid color-mix(in srgb, var(--interactive-accent) 25%, transparent);
}

.note-card-meta {
  margin-top: auto;
  padding-top: 8px;
  border-top: 1px solid var(--background-modifier-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--text-faint);
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.tag-pill {
  font-size: 11.5px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--background-primary);
  border: 1px solid var(--background-modifier-border);
  color: var(--text-muted);
}

.empty-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: 56px 20px;
  border: 1px dashed var(--background-modifier-border);
  border-radius: var(--radius-l);
  color: var(--text-muted);
}

/* Note Reading Layout (3-column Obsidian-inspired layout) */
.note-shell {
  max-width: 1440px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr) 240px;
  gap: 0;
  min-height: calc(100vh - 56px);
}

.left-sidebar {
  position: sticky;
  top: 56px;
  align-self: start;
  height: calc(100vh - 56px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 20px 14px 32px;
  border-right: 1px solid var(--background-modifier-border);
  background: var(--background-primary-alt);
}

.sidebar-section-title {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-faint);
  padding: 0 10px 8px;
  margin: 0;
}

.sidebar-nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sidebar-nav-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: var(--radius-m);
  color: var(--text-muted);
  font-size: 13.5px;
  line-height: 1.35;
  text-decoration: none !important;
  transition: background var(--anim-duration-fast, 160ms) ease, color var(--anim-duration-fast, 160ms) ease;
}

.sidebar-nav-link:hover {
  background: var(--background-secondary);
  color: var(--text-normal);
}

.sidebar-nav-link.active {
  background: color-mix(in srgb, var(--interactive-accent) 16%, transparent);
  color: var(--text-accent);
  font-weight: 500;
}

.note-main {
  min-width: 0;
  padding: 36px clamp(20px, 4vw, 56px) 96px;
}

.note-article-wrap {
  max-width: var(--file-line-width);
  margin: 0 auto;
}

/* Frontmatter Properties Box (Obsidian Properties style) */
.note-properties {
  margin-bottom: 28px;
  padding: 14px 16px;
  border-radius: var(--radius-l);
  border: 1px solid var(--background-modifier-border);
  background: var(--background-secondary);
  font-size: 13px;
}

.note-properties-grid {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 18px;
  align-items: baseline;
}

.prop-key {
  color: var(--text-faint);
  font-weight: 500;
  white-space: nowrap;
}

.prop-val {
  color: var(--text-muted);
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}

/* Right TOC Sidebar */
.right-toc {
  position: sticky;
  top: 56px;
  align-self: start;
  height: calc(100vh - 56px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 20px 16px 40px;
  border-left: 1px solid var(--background-modifier-border);
  scrollbar-width: thin;
  scrollbar-color: var(--background-modifier-border-hover) transparent;
}

.toc-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.toc-item a {
  display: block;
  padding: 4px 8px;
  border-left: 2px solid transparent;
  font-size: 12.5px;
  line-height: 1.4;
  color: var(--text-faint);
  text-decoration: none !important;
  transition: color var(--anim-duration-fast, 160ms) ease, border-color var(--anim-duration-fast, 160ms) ease;
}

.toc-item a:hover {
  color: var(--text-normal);
}

.toc-item a.active {
  color: var(--text-accent);
  border-left-color: var(--interactive-accent);
  font-weight: 500;
}

.toc-level-2 a { padding-left: 14px; }
.toc-level-3 a { padding-left: 24px; }
.toc-level-4 a { padding-left: 34px; }

/* Obsidian Markdown Rendered Content */
.markdown-rendered {
  color: var(--text-normal);
  font-size: 16px;
  line-height: 1.7;
  word-wrap: break-word;
}

.markdown-rendered > :first-child {
  margin-top: 0;
}

.markdown-rendered h1,
.markdown-rendered h2,
.markdown-rendered h3,
.markdown-rendered h4,
.markdown-rendered h5,
.markdown-rendered h6 {
  position: relative;
  color: var(--text-normal);
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.3;
  margin-top: 1.85em;
  margin-bottom: 0.65em;
}

.markdown-rendered h1 {
  font-size: 2rem;
  font-weight: 700;
  padding-bottom: 0.3em;
  border-bottom: 1px solid var(--background-modifier-border);
}

.markdown-rendered h2 {
  font-size: 1.5rem;
  padding-bottom: 0.25em;
  border-bottom: 1px solid var(--background-modifier-border);
}

.markdown-rendered h3 { font-size: 1.24rem; }
.markdown-rendered h4 { font-size: 1.06rem; }
.markdown-rendered h5 { font-size: 0.96rem; color: var(--text-muted); }
.markdown-rendered h6 { font-size: 0.9rem; color: var(--text-muted); }

.heading-anchor {
  margin-left: 8px;
  opacity: 0;
  color: var(--text-faint);
  font-weight: 400;
  text-decoration: none !important;
  transition: opacity var(--anim-duration-fast, 160ms) ease;
}

.heading-anchor-target:hover .heading-anchor,
.heading-anchor:focus {
  opacity: 1;
}

.markdown-rendered p {
  margin: 0 0 1em;
}

.markdown-rendered ul,
.markdown-rendered ol {
  margin: 0 0 1.1em;
  padding-left: 1.6em;
}

.markdown-rendered li {
  margin: 0.3em 0;
}

.markdown-rendered li > ul,
.markdown-rendered li > ol {
  margin: 0.25em 0;
}

.markdown-rendered li.task-list-item {
  list-style: none;
  margin-left: -1.4em;
}

.task-list-item-checkbox {
  margin-right: 6px;
  accent-color: var(--interactive-accent);
  vertical-align: middle;
}

.markdown-rendered hr {
  border: 0;
  border-top: 1px solid var(--background-modifier-border);
  margin: 2em 0;
}

.markdown-rendered blockquote {
  margin: 1.2em 0;
  padding: 0.65em 1.1em;
  border-left: 3px solid var(--interactive-accent);
  background: color-mix(in srgb, var(--background-secondary) 60%, transparent);
  border-radius: 0 var(--radius-m) var(--radius-m) 0;
  color: var(--text-muted);
}

.markdown-rendered blockquote > :last-child {
  margin-bottom: 0;
}

.markdown-rendered mark {
  background: var(--text-highlight-bg);
  color: inherit;
  padding: 0.08em 0.28em;
  border-radius: 4px;
}

/* Wikilinks */
.internal-link {
  color: var(--text-accent);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--text-accent) 40%, transparent);
  text-underline-offset: 3px;
}

.internal-link:hover {
  color: var(--text-accent-hover);
  text-decoration-color: var(--text-accent-hover);
}

.internal-link.is-unresolved {
  color: var(--text-faint);
  font-weight: 400;
  text-decoration: underline dotted var(--text-faint);
  cursor: help;
}

.obsidian-embed-note {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: var(--radius-m);
  border: 1px solid var(--background-modifier-border);
  background: var(--background-secondary);
  color: var(--text-normal);
  font-size: 14px;
  text-decoration: none !important;
}

.obsidian-embed-note:hover {
  border-color: var(--interactive-accent);
}

.embed-badge {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--interactive-accent) 18%, transparent);
  color: var(--text-accent);
}

/* Callouts (Obsidian Baseline styled) */
.callout {
  margin: 1.25em 0;
  border-radius: var(--radius-m);
  border: 1px solid color-mix(in srgb, var(--callout-color) 28%, var(--background-modifier-border));
  border-left: 3px solid var(--callout-color);
  background: color-mix(in srgb, var(--callout-color) 8%, var(--background-secondary));
  overflow: hidden;
}

.callout-title {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  font-weight: 600;
  font-size: 14.5px;
  color: var(--callout-color);
  list-style: none;
}

.callout.is-collapsible > summary.callout-title {
  cursor: pointer;
  user-select: none;
}

.callout.is-collapsible > summary.callout-title::-webkit-details-marker {
  display: none;
}

.callout-icon {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.callout-fold {
  margin-left: auto;
  width: 8px;
  height: 8px;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(-45deg);
  transition: transform 150ms ease;
}

details.callout[open] .callout-fold {
  transform: rotate(45deg);
}

.callout-content {
  padding: 0 14px 12px;
  font-size: 15px;
  color: var(--text-normal);
}

.callout-content > :first-child {
  margin-top: 2px;
}

.callout-content > :last-child {
  margin-bottom: 0;
}

/* Inline Code & Highlight.js Code Blocks */
.markdown-rendered :not(pre) > code {
  font-family: var(--font-monospace);
  font-size: 0.87em;
  padding: 0.14em 0.38em;
  border-radius: 5px;
  background: var(--background-secondary);
  border: 1px solid var(--background-modifier-border);
  color: var(--code-normal);
}

.code-block-wrap {
  margin: 1.25em 0;
  border-radius: var(--radius-m);
  border: 1px solid var(--background-modifier-border);
  background: var(--code-background, var(--background-primary-alt));
  overflow: hidden;
}

.code-block-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px;
  border-bottom: 1px solid var(--background-modifier-border);
  background: var(--background-secondary);
}

.code-lang {
  font-family: var(--font-monospace);
  font-size: 11.5px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-faint);
}

.copy-code-btn {
  padding: 2px 8px;
  border-radius: 5px;
  border: 1px solid var(--background-modifier-border);
  background: var(--background-primary);
  color: var(--text-muted);
  font-family: var(--font-interface);
  font-size: 11.5px;
  cursor: pointer;
}

.copy-code-btn:hover {
  color: var(--text-normal);
  border-color: var(--background-modifier-border-hover);
}

.code-block {
  margin: 0;
  padding: 14px 16px;
  overflow-x: auto;
  font-family: var(--font-monospace);
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--code-normal);
}

.code-block code {
  font-family: inherit;
  background: transparent !important;
  border: none !important;
  padding: 0 !important;
}

/* Highlight.js mapped directly to Obsidian Baseline's --code-* palette */
.hljs { color: var(--code-normal); }
.hljs-comment, .hljs-quote { color: var(--code-comment); font-style: italic; }
.hljs-keyword, .hljs-selector-tag, .hljs-subst { color: var(--code-keyword); font-weight: 500; }
.hljs-string, .hljs-doctag, .hljs-regexp { color: var(--code-string); }
.hljs-title, .hljs-section, .hljs-selector-id, .hljs-title.function_ { color: var(--code-function); }
.hljs-number, .hljs-literal, .hljs-variable, .hljs-template-variable { color: var(--code-value); }
.hljs-attr, .hljs-attribute, .hljs-property, .hljs-built_in, .hljs-type { color: var(--code-property); }
.hljs-tag, .hljs-name, .hljs-symbol { color: var(--code-tag); }
.hljs-punctuation, .hljs-operator { color: var(--code-punctuation); }
.hljs-meta, .hljs-important { color: var(--code-important); }

/* Tables */
.table-wrapper {
  margin: 1.25em 0;
  overflow-x: auto;
  border-radius: var(--radius-m);
  border: 1px solid var(--background-modifier-border);
}

.markdown-rendered table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14.5px;
  line-height: 1.5;
}

.markdown-rendered th,
.markdown-rendered td {
  padding: 10px 14px;
  border-bottom: 1px solid var(--background-modifier-border);
  border-right: 1px solid var(--background-modifier-border);
  text-align: left;
  vertical-align: top;
}

.markdown-rendered th:last-child,
.markdown-rendered td:last-child {
  border-right: none;
}

.markdown-rendered tr:last-child td {
  border-bottom: none;
}

.markdown-rendered thead th {
  background: var(--background-secondary);
  font-weight: 600;
  color: var(--text-normal);
}

.markdown-rendered tbody tr:nth-child(even) {
  background: color-mix(in srgb, var(--background-secondary) 40%, transparent);
}

/* KaTeX Math */
.math-block {
  margin: 1.25em 0;
  padding: 14px 16px;
  overflow-x: auto;
  text-align: center;
  border-radius: var(--radius-m);
  background: color-mix(in srgb, var(--background-secondary) 55%, transparent);
  border: 1px solid var(--background-modifier-border);
}

.katex-display {
  margin: 0 !important;
}

.katex {
  font-size: 1.06em;
}

/* Pele Mermaid Diagrams */
.mermaid-diagram {
  margin: 1.4em 0;
  border-radius: var(--radius-l);
  border: 1px solid var(--background-modifier-border);
  background: var(--background-primary-alt);
  box-shadow: var(--shadow-s);
  overflow: hidden;
  transition: border-color var(--anim-duration-fast, 160ms) ease;
}

.mermaid-diagram:hover {
  border-color: var(--background-modifier-border-hover);
}

.mermaid-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  border-bottom: 1px solid var(--background-modifier-border);
  background: var(--background-secondary);
}

.mermaid-badge {
  font-family: var(--font-monospace);
  font-size: 11px;
  color: var(--text-faint);
}

.mermaid-controls {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.mermaid-ctrl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 26px;
  min-width: 26px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--background-modifier-border);
  background: var(--background-primary);
  color: var(--text-muted);
  font-family: var(--font-interface);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  transition: color var(--anim-duration-fast, 160ms) ease,
              border-color var(--anim-duration-fast, 160ms) ease,
              background var(--anim-duration-fast, 160ms) ease;
}

.mermaid-ctrl-btn:hover {
  color: var(--text-normal);
  border-color: var(--interactive-accent);
  background: var(--background-secondary-alt);
}

.mermaid-svg-wrap {
  position: relative;
  padding: 16px;
  overflow: auto;
  resize: vertical;
  min-height: 92px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  cursor: zoom-in;
  background: var(--background-primary-alt);
}

.mermaid-svg-wrap:focus-visible {
  outline: 2px solid var(--interactive-accent);
  outline-offset: -2px;
}

.mermaid-svg-wrap svg {
  display: block;
  flex-shrink: 0;
}

.mermaid-svg-wrap:not(.is-zoomed) svg {
  max-width: 100% !important;
  height: auto !important;
}

.mermaid-svg-wrap.is-zoomed {
  justify-content: flex-start;
}

.mermaid-svg-wrap.is-zoomed svg {
  max-width: none !important;
}

/* Images & Embeds */
.obsidian-embed-image {
  margin: 1.4em 0;
  text-align: center;
}

.obsidian-embed-image img,
.markdown-rendered img {
  max-width: 100%;
  height: auto;
  border-radius: var(--radius-m);
  border: 1px solid var(--background-modifier-border);
  cursor: zoom-in;
  box-shadow: var(--shadow-s);
}

/* Backlinks Section */
.backlinks-panel {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--background-modifier-border);
}

.backlinks-panel h2 {
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-faint);
  margin: 0 0 12px;
}

.backlinks-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.backlink-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: var(--radius-m);
  border: 1px solid var(--background-modifier-border);
  background: var(--background-secondary);
  color: var(--text-normal);
  font-size: 13.5px;
  text-decoration: none !important;
}

.backlink-chip:hover {
  border-color: var(--interactive-accent);
  color: var(--text-accent);
}

/* Quick Search Modal (Ctrl+K) */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.58);
  backdrop-filter: blur(4px);
  display: none;
  align-items: flex-start;
  justify-content: center;
  padding: 10vh 16px 24px;
}

.modal-backdrop.open {
  display: flex;
}

.search-modal {
  width: 100%;
  max-width: 640px;
  max-height: 76vh;
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-xl);
  border: 1px solid var(--background-modifier-border);
  background: var(--background-primary);
  box-shadow: var(--shadow-l);
  overflow: hidden;
}

.search-modal-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--background-modifier-border);
}

.search-modal-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: var(--text-normal);
  font-family: var(--font-interface);
  font-size: 15px;
}

.search-modal-results {
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.search-modal-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  border-radius: var(--radius-m);
  color: var(--text-normal);
  text-decoration: none !important;
}

.search-modal-item:hover,
.search-modal-item.selected {
  background: var(--background-secondary);
}

.search-modal-title {
  font-weight: 600;
  font-size: 14.5px;
}

.search-modal-snippet {
  font-size: 12.5px;
  color: var(--text-muted);
  line-height: 1.45;
}

/* Lightbox Modal for Images & Interactive Pele Mermaid Diagrams */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(0, 0, 0, 0.82);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.lightbox-backdrop.open {
  display: flex;
}

.lightbox-shell {
  width: min(95vw, 1560px);
  height: min(90vh, 960px);
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-xl);
  border: 1px solid var(--background-modifier-border);
  background: var(--background-primary);
  box-shadow: var(--shadow-l);
  overflow: hidden;
}

.lightbox-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--background-modifier-border);
  background: var(--background-secondary);
  flex-shrink: 0;
}

.lightbox-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lightbox-controls {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.lightbox-zoom-label {
  min-width: 48px;
  text-align: center;
  font-family: var(--font-monospace);
  font-size: 12px;
  color: var(--text-muted);
}

.lightbox-stage {
  flex: 1;
  min-height: 0;
  overflow: auto;
  position: relative;
  display: grid;
  place-items: center;
  padding: 28px;
  background: var(--background-primary-alt);
  cursor: grab;
  user-select: none;
}

.lightbox-stage.is-dragging {
  cursor: grabbing;
}

.lightbox-stage-inner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transform-origin: center center;
}

.lightbox-stage-inner svg {
  display: block;
  max-width: none !important;
  max-height: none !important;
  flex-shrink: 0;
}

.lightbox-stage-inner img {
  display: block;
  max-width: none !important;
  max-height: none !important;
  border-radius: var(--radius-m);
  pointer-events: none;
}

.lightbox-hint {
  padding: 6px 14px;
  border-top: 1px solid var(--background-modifier-border);
  background: var(--background-secondary);
  font-size: 11.5px;
  color: var(--text-faint);
  text-align: center;
  flex-shrink: 0;
}

/* Responsive Breakpoints */
@media (max-width: 1180px) {
  .note-shell {
    grid-template-columns: 240px minmax(0, 1fr);
  }
  .right-toc {
    display: none;
  }
}

@media (max-width: 860px) {
  .note-shell {
    grid-template-columns: minmax(0, 1fr);
  }
  .mobile-nav-btn {
    display: inline-flex;
  }
  .search-trigger-btn {
    min-width: auto;
  }
  .search-trigger-text,
  .header-crumb {
    display: none;
  }
  .left-sidebar {
    position: fixed;
    top: 56px;
    left: 0;
    bottom: 0;
    width: min(300px, 85vw);
    z-index: 60;
    transform: translateX(-105%);
    transition: transform 200ms ease;
    box-shadow: var(--shadow-l);
  }
  .left-sidebar.open {
    transform: translateX(0);
  }
}
`;
