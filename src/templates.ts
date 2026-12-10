import type { NoteFrontmatter } from "./frontmatter.ts";
import type { HeadingItem } from "./markdown.ts";
import { escapeHtml } from "./slug.ts";

export interface BuiltNoteSummary {
  slug: string;
  url: string; // e.g. "notes/brzozowskis-algorithm.html"
  title: string;
  filename: string;
  frontmatter: NoteFrontmatter;
  headings: HeadingItem[];
  excerpt: string;
  wordCount: number;
  mermaidCount: number;
  outgoingLinks: string[];
  backlinks: Array<{ slug: string; title: string }>;
}

const THEME_INIT_SCRIPT = `<script>(function(){try{var t=localStorage.getItem("school-notes-theme");if(t==="light"||t==="dark"){document.documentElement.dataset.initTheme=t;}}catch(e){}})();</script>`;

function renderHead(title: string, rootPrefix: string, includeKatex: boolean): string {
  return `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${rootPrefix}/assets/obsidian-base.css" />
  <link rel="stylesheet" href="${rootPrefix}/assets/baseline-theme.css" />
  ${includeKatex ? `<link rel="stylesheet" href="${rootPrefix}/assets/katex/katex.min.css" />` : ""}
  <link rel="stylesheet" href="${rootPrefix}/assets/site.css" />
  ${THEME_INIT_SCRIPT}
</head>`;
}

function renderHeader(rootPrefix: string, siteTitle: string, currentNoteTitle?: string): string {
  const mobileBtn = currentNoteTitle
    ? `<button type="button" id="mobile-nav-btn" class="icon-btn mobile-nav-btn" aria-label="Toggle notes menu">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>`
    : "";

  const crumb = currentNoteTitle
    ? `<span class="header-crumb"><span>/</span><span class="header-crumb-title">${escapeHtml(currentNoteTitle)}</span></span>`
    : "";

  return `<header class="site-header">
  <div class="site-header-inner">
    <div class="header-left">
      ${mobileBtn}
      <a class="site-brand" href="${rootPrefix}/index.html">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
        </span>
        <span>${escapeHtml(siteTitle)}</span>
      </a>
      ${crumb}
    </div>
    <div class="header-actions">
      <button type="button" id="search-trigger-btn" class="icon-btn search-trigger-btn" aria-label="Search notes">
        <span class="search-trigger-label">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <span class="search-trigger-text">Search notes...</span>
        </span>
        <span class="kbd">Ctrl K</span>
      </button>
      <button type="button" id="theme-toggle-btn" class="icon-btn" aria-label="Toggle theme" title="Toggle light/dark theme">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
      </button>
    </div>
  </div>
</header>`;
}

function renderSearchModal(): string {
  return `<div id="search-modal-backdrop" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Quick search">
  <div class="search-modal">
    <div class="search-modal-head">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--text-faint);flex-shrink:0;"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="search-modal-input" class="search-modal-input" type="search" placeholder="Search titles, headings, tags, or note content..." autocomplete="off" />
      <span class="kbd">Esc</span>
    </div>
    <div id="search-modal-results" class="search-modal-results"></div>
  </div>
</div>`;
}

function renderBodyClassSyncScript(): string {
  return `<script>(function(){var t=document.documentElement.dataset.initTheme;if(t==="light"){document.body.classList.remove("theme-dark");document.body.classList.add("theme-light");}})();</script>`;
}

export function renderIndexPage(notes: BuiltNoteSummary[], siteTitle: string): string {
  const totalWords = notes.reduce((acc, n) => acc + n.wordCount, 0);
  const totalDiagrams = notes.reduce((acc, n) => acc + n.mermaidCount, 0);

  // Compute tag frequencies for filter chips (exclude overly generic tags if many)
  const tagCounts = new Map<string, number>();
  for (const note of notes) {
    for (const tag of note.frontmatter.tags) {
      const normalized = tag.toLowerCase();
      tagCounts.set(normalized, (tagCounts.get(normalized) ?? 0) + 1);
    }
  }
  const topTags = Array.from(tagCounts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 12);

  const filterChipsHtml = [
    `<button type="button" class="filter-chip active" data-tag="all">All (${notes.length})</button>`,
    ...topTags.map(
      ([tag, count]) =>
        `<button type="button" class="filter-chip" data-tag="${escapeHtml(tag)}">#${escapeHtml(tag)} (${count})</button>`,
    ),
  ].join("\n        ");

  const cardsHtml = notes
    .map((note) => {
      const badges: string[] = [];
      if (note.frontmatter.aiGenerated) {
        badges.push(`<span class="badge badge-ai">AI Note</span>`);
      }
      if (note.frontmatter.status === "complete") {
        badges.push(`<span class="badge badge-complete">Complete</span>`);
      } else if (note.frontmatter.status === "in-progress") {
        badges.push(`<span class="badge badge-progress">In Progress</span>`);
      }

      const tagsHtml = note.frontmatter.tags
        .slice(0, 5)
        .map((tag) => `<span class="tag-pill">#${escapeHtml(tag)}</span>`)
        .join("");

      const readMin = Math.max(1, Math.round(note.wordCount / 220));

      return `<a class="note-card" href="./${escapeHtml(note.url)}">
        <div class="note-card-top">
          <h2 class="note-card-title">${escapeHtml(note.title)}</h2>
          <div class="note-card-badges">${badges.join("")}</div>
        </div>
        <p class="note-card-excerpt">${escapeHtml(note.excerpt)}</p>
        <div class="note-card-meta">
          <div class="tag-list">${tagsHtml}</div>
          <span>${readMin} min read</span>
        </div>
      </a>`;
    })
    .join("\n      ");

  return `<!DOCTYPE html>
<html lang="en">
${renderHead(siteTitle, ".", false)}
<body class="theme-dark accented-interface" data-root=".">
  ${renderBodyClassSyncScript()}
  ${renderHeader(".", siteTitle)}
  <main class="index-container">
    <section class="index-hero">
      <h1>${escapeHtml(siteTitle)}</h1>
      <p class="index-subtitle">
        <span class="stat-dot">${notes.length} published notes</span>
        <span>·</span>
        <span class="stat-dot">${totalWords.toLocaleString("en-US")} words</span>
        ${totalDiagrams > 0 ? `<span>·</span><span class="stat-dot">${totalDiagrams} diagrams</span>` : ""}
      </p>
    </section>

    <section class="search-panel" aria-label="Search and filter notes">
      <div class="search-input-wrap">
        <span class="search-input-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </span>
        <input id="index-search-input" class="search-input" type="search" placeholder="Search all notes by title, topic, lecturer, tag, or content... (Press /)" autocomplete="off" />
        <button type="button" id="search-clear-btn" class="search-clear-btn">Clear</button>
      </div>
      <div class="filter-bar">
        ${filterChipsHtml}
      </div>
      <div id="search-status" class="search-status" aria-live="polite"></div>
    </section>

    <section id="notes-grid" class="notes-grid" aria-label="Published notes">
      ${cardsHtml || `<div class="empty-state">No published notes yet. Mark <code>publish: true</code> in frontmatter and run the publisher.</div>`}
    </section>
  </main>
  ${renderSearchModal()}
  <script src="./assets/app.js" defer></script>
</body>
</html>
`;
}

export function renderNotePage(
  note: BuiltNoteSummary,
  articleHtml: string,
  allNotes: BuiltNoteSummary[],
  siteTitle: string,
  relatedHtmlLinks: string[],
): string {
  const sidebarItems = allNotes
    .map((item) => {
      const active = item.slug === note.slug ? " active" : "";
      return `<li><a class="sidebar-nav-link${active}" href="./${escapeHtml(item.slug)}.html">${escapeHtml(item.title)}</a></li>`;
    })
    .join("\n          ");

  const tocHeadings = note.headings.filter((h) => h.level >= 1 && h.level <= 4);
  const tocItems = tocHeadings
    .map(
      (h) =>
        `<li class="toc-item toc-level-${h.level}"><a href="#${escapeHtml(h.slug)}">${escapeHtml(h.text)}</a></li>`,
    )
    .join("\n          ");

  // Frontmatter Properties rows
  const propRows: string[] = [];
  if (note.frontmatter.course) {
    propRows.push(
      `<span class="prop-key">Course</span><span class="prop-val">${escapeHtml(note.frontmatter.course)}</span>`,
    );
  }
  if (note.frontmatter.lecturers.length > 0) {
    propRows.push(
      `<span class="prop-key">Lecturers</span><span class="prop-val">${note.frontmatter.lecturers.map((l) => `<span class="tag-pill">${escapeHtml(l)}</span>`).join("")}</span>`,
    );
  }
  if (note.frontmatter.status) {
    const cls =
      note.frontmatter.status === "complete"
        ? "badge badge-complete"
        : note.frontmatter.status === "in-progress"
          ? "badge badge-progress"
          : "badge";
    propRows.push(
      `<span class="prop-key">Status</span><span class="prop-val"><span class="${cls}">${escapeHtml(note.frontmatter.status)}</span>${note.frontmatter.aiGenerated ? `<span class="badge badge-ai">AI Note</span>` : ""}</span>`,
    );
  } else if (note.frontmatter.aiGenerated) {
    propRows.push(
      `<span class="prop-key">Authoring</span><span class="prop-val"><span class="badge badge-ai">AI Note</span></span>`,
    );
  }
  if (note.frontmatter.date) {
    propRows.push(
      `<span class="prop-key">Date</span><span class="prop-val">${escapeHtml(note.frontmatter.date)}</span>`,
    );
  }
  if (note.frontmatter.tags.length > 0) {
    propRows.push(
      `<span class="prop-key">Tags</span><span class="prop-val">${note.frontmatter.tags.map((t) => `<span class="tag-pill">#${escapeHtml(t)}</span>`).join("")}</span>`,
    );
  }
  if (relatedHtmlLinks.length > 0) {
    propRows.push(
      `<span class="prop-key">Related</span><span class="prop-val">${relatedHtmlLinks.join(" ")}</span>`,
    );
  }

  const propertiesHtml =
    propRows.length > 0
      ? `<section class="note-properties" aria-label="Note properties">
          <div class="note-properties-grid">
            ${propRows.join("\n            ")}
          </div>
        </section>`
      : "";

  const backlinksHtml =
    note.backlinks.length > 0
      ? `<section class="backlinks-panel" aria-label="Backlinks">
          <h2>Backlinks (${note.backlinks.length})</h2>
          <div class="backlinks-list">
            ${note.backlinks
              .map(
                (bl) =>
                  `<a class="backlink-chip" href="./${escapeHtml(bl.slug)}.html">← ${escapeHtml(bl.title)}</a>`,
              )
              .join("\n            ")}
          </div>
        </section>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
${renderHead(`${note.title} · ${siteTitle}`, "..", true)}
<body class="theme-dark accented-interface" data-root="..">
  ${renderBodyClassSyncScript()}
  ${renderHeader("..", siteTitle, note.title)}
  <div class="note-shell">
    <aside id="left-sidebar" class="left-sidebar" aria-label="Published notes">
      <p class="sidebar-section-title">Published Notes (${allNotes.length})</p>
      <ul class="sidebar-nav-list">
        <li><a class="sidebar-nav-link" href="../index.html">← All Notes</a></li>
        ${sidebarItems}
      </ul>
    </aside>

    <main class="note-main">
      <div class="note-article-wrap">
        ${propertiesHtml}
        <article class="markdown-rendered">
          ${articleHtml}
        </article>
        ${backlinksHtml}
      </div>
    </main>

    <aside class="right-toc" aria-label="Table of contents">
      ${
        tocHeadings.length > 0
          ? `<p class="sidebar-section-title">On This Page</p>
      <ul class="toc-list">
        ${tocItems}
      </ul>`
          : ""
      }
    </aside>
  </div>
  ${renderSearchModal()}
  <script src="../assets/app.js" defer></script>
</body>
</html>
`;
}

export function renderNotFoundPage(siteTitle: string): string {
  return `<!DOCTYPE html>
<html lang="en">
${renderHead(`Page Not Found · ${siteTitle}`, ".", false)}
<body class="theme-dark accented-interface" data-root=".">
  ${renderBodyClassSyncScript()}
  ${renderHeader(".", siteTitle)}
  <main class="index-container" style="text-align:center;padding-top:96px;">
    <h1>Note not found</h1>
    <p style="color:var(--text-muted);margin-bottom:24px;">This page doesn't exist or isn't published.</p>
    <a class="icon-btn" href="./index.html" style="display:inline-flex;padding:0 16px;">← Return to All Notes</a>
  </main>
  ${renderSearchModal()}
  <script src="./assets/app.js" defer></script>
</body>
</html>
`;
}
