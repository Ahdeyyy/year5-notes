import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, extname, join, relative, resolve } from "node:path";
import { CLIENT_JS } from "./client.ts";
import { extractFirstHeading, parseFrontmatter } from "./frontmatter.ts";
import {
  collectHeadings,
  renderObsidianMarkdown,
  type HeadingItem,
  type NoteLookupEntry,
} from "./markdown.ts";
import { escapeHtml, normalizeLookupKey, slugify } from "./slug.ts";
import { OBSIDIAN_BASE_CSS, SITE_CSS } from "./styles.ts";
import {
  renderIndexPage,
  renderNotFoundPage,
  renderNotePage,
  type BuiltNoteSummary,
} from "./templates.ts";

export interface BuildOptions {
  contentDir: string;
  repoThemeDir: string;
  outDir: string;
  siteTitle?: string;
}

export interface BuildResult {
  noteCount: number;
  imageCount: number;
  mermaidCount: number;
  mermaidErrors: string[];
  outDir: string;
}

interface SourceNote {
  filePath: string;
  relPath: string;
  filename: string;
  slug: string;
  title: string;
  body: string;
  frontmatter: ReturnType<typeof parseFrontmatter>["frontmatter"];
  preHeadings: HeadingItem[];
}

function walkFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const files: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(full));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

function copyDirectoryRecursive(src: string, dest: string): void {
  if (!existsSync(src)) return;
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src, { withFileTypes: true })) {
    const srcPath = join(src, entry.name);
    const destPath = join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirectoryRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      copyFileSync(srcPath, destPath);
    }
  }
}

function resolveFrontmatterRelatedLink(
  rawItem: string,
  noteLookup: Map<string, NoteLookupEntry>,
): string {
  const wikiMatch = rawItem.match(/^\[\[([^\]|]+)(?:\\?\|([^\]]+))?\]\]$/);
  const target = (wikiMatch?.[1] ?? rawItem).split("#")[0]?.trim() ?? rawItem;
  const alias = wikiMatch?.[2]?.trim();

  const entry =
    noteLookup.get(normalizeLookupKey(target)) ??
    noteLookup.get(normalizeLookupKey(basename(target)));

  if (entry) {
    return `<a class="internal-link" href="./${escapeHtml(entry.slug)}.html">${escapeHtml(alias ?? entry.title)}</a>`;
  }
  return `<span class="internal-link is-unresolved">${escapeHtml(alias ?? target)}</span>`;
}

export function buildSite(options: BuildOptions): BuildResult {
  const siteTitle = options.siteTitle ?? "Year 5 School Notes";
  const notesDir = join(options.contentDir, "notes");
  const imagesDir = join(options.contentDir, "images");
  const outDir = resolve(options.outDir);

  if (existsSync(outDir)) {
    rmSync(outDir, { recursive: true, force: true });
  }
  mkdirSync(join(outDir, "notes"), { recursive: true });
  mkdirSync(join(outDir, "assets", "katex"), { recursive: true });
  mkdirSync(join(outDir, "images"), { recursive: true });

  // 1. Copy static assets: Baseline theme, obsidian-base.css, site.css, app.js, KaTeX CSS & fonts
  writeFileSync(join(outDir, "assets", "obsidian-base.css"), OBSIDIAN_BASE_CSS, "utf8");
  writeFileSync(join(outDir, "assets", "site.css"), SITE_CSS, "utf8");
  writeFileSync(join(outDir, "assets", "app.js"), CLIENT_JS, "utf8");

  const baselineCssSrc = join(options.repoThemeDir, "theme.css");
  if (existsSync(baselineCssSrc)) {
    copyFileSync(baselineCssSrc, join(outDir, "assets", "baseline-theme.css"));
  } else {
    writeFileSync(
      join(outDir, "assets", "baseline-theme.css"),
      "/* Baseline theme.css not copied yet */\n",
      "utf8",
    );
  }

  // Copy KaTeX stylesheet & fonts from node_modules/katex/dist
  const katexDistDir = resolve(import.meta.dir, "..", "node_modules", "katex", "dist");
  const katexCssSrc = join(katexDistDir, "katex.min.css");
  const katexFontsSrc = join(katexDistDir, "fonts");
  if (existsSync(katexCssSrc)) {
    copyFileSync(katexCssSrc, join(outDir, "assets", "katex", "katex.min.css"));
  }
  if (existsSync(katexFontsSrc)) {
    copyDirectoryRecursive(katexFontsSrc, join(outDir, "assets", "katex", "fonts"));
  }

  // 2. Copy referenced images and build image lookup map
  const imageLookup = new Map<string, string>();
  const sourceImages = walkFiles(imagesDir);
  for (const imgPath of sourceImages) {
    const name = basename(imgPath);
    copyFileSync(imgPath, join(outDir, "images", name));
    imageLookup.set(name.toLowerCase(), name);
  }

  // 3. Load all published markdown notes from content/notes/
  const mdFiles = walkFiles(notesDir)
    .filter((f) => f.toLowerCase().endsWith(".md"))
    .sort((a, b) => a.localeCompare(b));

  const usedNoteSlugs = new Set<string>();
  const sourceNotes: SourceNote[] = [];

  for (const filePath of mdFiles) {
    const raw = readFileSync(filePath, "utf8");
    const { frontmatter, body } = parseFrontmatter(raw);
    if (!frontmatter.publish) continue;

    const relPath = relative(notesDir, filePath).replace(/\\/g, "/");
    const filename = basename(filePath, extname(filePath));
    const baseSlug = slugify(filename) || "note";
    let slug = baseSlug;
    let suffix = 2;
    while (usedNoteSlugs.has(slug)) {
      slug = `${baseSlug}-${suffix++}`;
    }
    usedNoteSlugs.add(slug);

    const title = frontmatter.title ?? extractFirstHeading(body) ?? filename;
    const preHeadings = collectHeadings(body);

    sourceNotes.push({
      filePath,
      relPath,
      filename,
      slug,
      title,
      body,
      frontmatter,
      preHeadings,
    });
  }

  // 4. Build wikilink lookup index across all published notes
  const noteLookup = new Map<string, NoteLookupEntry>();
  for (const note of sourceNotes) {
    const headingMap = new Map<string, string>();
    for (const h of note.preHeadings) {
      const lowerText = h.text.toLowerCase();
      if (!headingMap.has(lowerText)) headingMap.set(lowerText, h.slug);
      if (!headingMap.has(h.slug)) headingMap.set(h.slug, h.slug);
    }

    const entry: NoteLookupEntry = {
      slug: note.slug,
      title: note.title,
      filename: note.filename,
      relPath: note.relPath,
      href: `./${note.slug}.html`,
      headings: headingMap,
    };

    const keys = [
      note.filename,
      note.relPath,
      note.slug,
      note.title,
      ...note.frontmatter.aliases,
    ];
    for (const k of keys) {
      const norm = normalizeLookupKey(k);
      if (norm && !noteLookup.has(norm)) {
        noteLookup.set(norm, entry);
      }
    }
  }

  // 5. Render every note to HTML
  let totalMermaid = 0;
  const allMermaidErrors: string[] = [];

  const renderedMap = new Map<
    string,
    {
      summary: BuiltNoteSummary;
      html: string;
      plainText: string;
    }
  >();

  for (const note of sourceNotes) {
    const rendered = renderObsidianMarkdown(note.body, {
      currentSlug: note.slug,
      noteLookup,
      imageLookup,
      imagesBasePath: "../images",
      notesBasePath: ".",
    });

    totalMermaid += rendered.mermaidCount;
    for (const err of rendered.mermaidErrors) {
      allMermaidErrors.push(`${note.filename}: ${err}`);
    }

    const words = rendered.plainText ? rendered.plainText.split(/\s+/).length : 0;
    const excerpt =
      rendered.plainText.length > 200
        ? `${rendered.plainText.slice(0, 197).trim()}...`
        : rendered.plainText;

    const summary: BuiltNoteSummary = {
      slug: note.slug,
      url: `notes/${note.slug}.html`,
      title: note.title,
      filename: note.filename,
      frontmatter: note.frontmatter,
      headings: rendered.headings,
      excerpt,
      wordCount: words,
      mermaidCount: rendered.mermaidCount,
      outgoingLinks: rendered.outgoingLinks,
      backlinks: [],
    };

    renderedMap.set(note.slug, {
      summary,
      html: rendered.html,
      plainText: rendered.plainText,
    });
  }

  // 6. Populate backlinks
  for (const { summary } of renderedMap.values()) {
    for (const targetSlug of summary.outgoingLinks) {
      const target = renderedMap.get(targetSlug);
      if (target && !target.summary.backlinks.some((b) => b.slug === summary.slug)) {
        target.summary.backlinks.push({
          slug: summary.slug,
          title: summary.title,
        });
      }
    }
  }

  const allSummaries = Array.from(renderedMap.values())
    .map((item) => item.summary)
    .sort((a, b) => a.title.localeCompare(b.title));

  // 7. Write individual note HTML pages
  for (const summary of allSummaries) {
    const rendered = renderedMap.get(summary.slug)!;
    const relatedLinks = summary.frontmatter.related.map((rel) =>
      resolveFrontmatterRelatedLink(rel, noteLookup),
    );
    const noteHtml = renderNotePage(
      summary,
      rendered.html,
      allSummaries,
      siteTitle,
      relatedLinks,
    );
    writeFileSync(join(outDir, "notes", `${summary.slug}.html`), noteHtml, "utf8");
  }

  // 8. Write Index page, 404 page, search-index.json, and .nojekyll for GitHub Pages
  writeFileSync(join(outDir, "index.html"), renderIndexPage(allSummaries, siteTitle), "utf8");
  writeFileSync(join(outDir, "404.html"), renderNotFoundPage(siteTitle), "utf8");
  writeFileSync(join(outDir, ".nojekyll"), "", "utf8");

  const searchIndex = allSummaries.map((summary) => {
    const rendered = renderedMap.get(summary.slug)!;
    return {
      slug: summary.slug,
      url: summary.url,
      title: summary.title,
      filename: summary.filename,
      tags: summary.frontmatter.tags,
      folders: summary.frontmatter.folders,
      course: summary.frontmatter.course ?? "",
      lecturers: summary.frontmatter.lecturers,
      status: summary.frontmatter.status ?? "",
      date: summary.frontmatter.date ?? "",
      aiGenerated: summary.frontmatter.aiGenerated,
      wordCount: summary.wordCount,
      headings: summary.headings.map((h) => ({ level: h.level, text: h.text, slug: h.slug })),
      excerpt: summary.excerpt,
      content: rendered.plainText,
    };
  });

  writeFileSync(join(outDir, "search-index.json"), JSON.stringify(searchIndex), "utf8");

  return {
    noteCount: allSummaries.length,
    imageCount: sourceImages.length,
    mermaidCount: totalMermaid,
    mermaidErrors: allMermaidErrors,
    outDir,
  };
}
