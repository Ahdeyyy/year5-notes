import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
} from "node:fs";
import { basename, dirname, extname, join, relative, resolve } from "node:path";
import { isNotePublished } from "./frontmatter.ts";

export interface SyncOptions {
  notesDir: string;
  imagesDir?: string;
  themeDir?: string;
  contentDir: string;
  repoThemeDir: string;
}

export interface SyncResult {
  publishedNotes: string[];
  copiedImages: string[];
  missingImages: string[];
  copiedThemeFiles: string[];
}

const IMAGE_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  ".svg",
  ".avif",
  ".bmp",
  ".ico",
]);

function walkFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const results: string[] = [];
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

function isImagePath(filePath: string): boolean {
  return IMAGE_EXTENSIONS.has(extname(filePath).toLowerCase());
}

/**
 * Extract all local image references from a markdown document:
 * - Obsidian embeds: ![[image.png]], ![[path/image.png|500]], ![[image.png|alt]]
 * - Markdown images: ![alt](path/to/image.png)
 */
export function extractReferencedImages(markdown: string): string[] {
  const refs = new Set<string>();

  // Strip fenced code blocks so code examples aren't treated as image references
  const withoutFences = markdown.replace(/(^|\r?\n)(`{3,}|~{3,})[^\n]*\r?\n[\s\S]*?\r?\n\2[ \t]*(?=\r?\n|$)/g, "\n");

  // Obsidian embeds: ![[target]] or ![[target|sizing/alt]]
  for (const match of withoutFences.matchAll(/!\[\[([^\]\r\n]+)\]\]/g)) {
    const inner = match[1] ?? "";
    const target = inner.split(/\\?\|/)[0]?.split("#")[0]?.trim() ?? "";
    if (target && isImagePath(target)) {
      refs.add(target);
    }
  }

  // Standard markdown images: ![alt](url "optional title")
  for (const match of withoutFences.matchAll(/!\[[^\]]*\]\(([^)\r\n]+)\)/g)) {
    const rawTarget = (match[1] ?? "").trim();
    const cleaned = rawTarget
      .replace(/^<|>$/g, "")
      .replace(/\s+["'][^"']*["']$/, "")
      .trim();
    if (!cleaned || /^(https?:|data:|mailto:)/i.test(cleaned)) continue;
    let decoded = cleaned;
    try {
      decoded = decodeURIComponent(cleaned);
    } catch {
      // Keep raw if malformed percent-encoding
    }
    if (isImagePath(decoded)) {
      refs.add(decoded);
    }
  }

  return Array.from(refs);
}

function resetDirectory(dir: string): void {
  if (existsSync(dir)) {
    rmSync(dir, { recursive: true, force: true });
  }
  mkdirSync(dir, { recursive: true });
}

export function syncVaultContent(options: SyncOptions): SyncResult {
  const notesDir = resolve(options.notesDir);
  if (!existsSync(notesDir) || !statSync(notesDir).isDirectory()) {
    throw new Error(`Notes directory does not exist: ${notesDir}`);
  }

  const destNotesDir = join(options.contentDir, "notes");
  const destImagesDir = join(options.contentDir, "images");

  resetDirectory(destNotesDir);
  resetDirectory(destImagesDir);

  const allSourceNotes = walkFiles(notesDir).filter((file) =>
    file.toLowerCase().endsWith(".md"),
  );

  const publishedNotes: string[] = [];
  const referencedImages = new Map<string, string>(); // image ref -> source note dir (for relative fallback)

  for (const sourceFile of allSourceNotes) {
    const raw = readFileSync(sourceFile, "utf8");
    if (!isNotePublished(raw)) continue;

    const relPath = relative(notesDir, sourceFile);
    const destPath = join(destNotesDir, relPath);
    mkdirSync(dirname(destPath), { recursive: true });
    copyFileSync(sourceFile, destPath);
    publishedNotes.push(relPath.replace(/\\/g, "/"));

    for (const imgRef of extractReferencedImages(raw)) {
      if (!referencedImages.has(imgRef)) {
        referencedImages.set(imgRef, dirname(sourceFile));
      }
    }
  }

  // Build image lookup index from --images-dir (and fallback from --notes-dir)
  const imageByRelPath = new Map<string, string>();
  const imageByBasename = new Map<string, string>();

  const indexImagesFrom = (rootDir: string) => {
    for (const file of walkFiles(rootDir)) {
      if (!isImagePath(file)) continue;
      const rel = relative(rootDir, file).replace(/\\/g, "/").toLowerCase();
      const base = basename(file).toLowerCase();
      if (!imageByRelPath.has(rel)) imageByRelPath.set(rel, file);
      if (!imageByBasename.has(base)) imageByBasename.set(base, file);
    }
  };

  if (options.imagesDir && existsSync(options.imagesDir)) {
    indexImagesFrom(resolve(options.imagesDir));
  }
  indexImagesFrom(notesDir);

  const copiedImages: string[] = [];
  const missingImages: string[] = [];
  const copiedDestNames = new Set<string>();

  for (const [imgRef, noteDir] of referencedImages.entries()) {
    const normalized = imgRef.replace(/\\/g, "/").replace(/^\.\//, "");
    const lowerNorm = normalized.toLowerCase();
    const lowerBase = basename(normalized).toLowerCase();

    let sourceImagePath =
      imageByRelPath.get(lowerNorm) ?? imageByBasename.get(lowerBase);

    if (!sourceImagePath) {
      const candidate = resolve(noteDir, normalized);
      if (existsSync(candidate) && statSync(candidate).isFile()) {
        sourceImagePath = candidate;
      }
    }

    if (!sourceImagePath) {
      missingImages.push(imgRef);
      continue;
    }

    const destName = basename(sourceImagePath);
    if (!copiedDestNames.has(destName.toLowerCase())) {
      const destImagePath = join(destImagesDir, destName);
      copyFileSync(sourceImagePath, destImagePath);
      copiedDestNames.add(destName.toLowerCase());
      copiedImages.push(destName);
    }
  }

  // Copy Obsidian Baseline theme if provided
  const copiedThemeFiles: string[] = [];
  if (options.themeDir) {
    const themeDir = resolve(options.themeDir);
    if (!existsSync(themeDir) || !statSync(themeDir).isDirectory()) {
      throw new Error(`Theme directory does not exist: ${themeDir}`);
    }
    mkdirSync(options.repoThemeDir, { recursive: true });
    for (const fileName of ["theme.css", "manifest.json"]) {
      const src = join(themeDir, fileName);
      if (existsSync(src) && statSync(src).isFile()) {
        copyFileSync(src, join(options.repoThemeDir, fileName));
        copiedThemeFiles.push(fileName);
      }
    }
  }

  publishedNotes.sort((a, b) => a.localeCompare(b));
  copiedImages.sort((a, b) => a.localeCompare(b));

  return {
    publishedNotes,
    copiedImages,
    missingImages,
    copiedThemeFiles,
  };
}
