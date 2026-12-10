import hljs from "highlight.js";
import katex from "katex";
import MarkdownIt, {
  type StateBlock,
  type StateCore,
  type StateInline,
  type Token,
} from "markdown-it";
import { render as renderPele } from "pele";
import { basename, extname } from "node:path";
import {
  encodePathSegments,
  escapeHtml,
  normalizeLookupKey,
  slugifyHeading,
} from "./slug.ts";

export interface HeadingItem {
  level: number;
  text: string;
  slug: string;
}

export interface NoteLookupEntry {
  slug: string;
  title: string;
  filename: string;
  relPath: string;
  href: string; // relative from /notes/<slug>.html (e.g. "./other-note.html")
  headings: Map<string, string>; // normalized heading text / slug -> actual unique slug
}

export interface RenderContext {
  currentSlug: string;
  noteLookup: Map<string, NoteLookupEntry>;
  imageLookup: Map<string, string>; // lowercase basename -> actual filename in content/images
  imagesBasePath: string; // e.g. "../images"
  notesBasePath: string; // e.g. "."
}

export interface RenderedMarkdown {
  html: string;
  headings: HeadingItem[];
  outgoingLinks: string[]; // target note slugs
  mermaidCount: number;
  mermaidErrors: string[];
  plainText: string;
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

/**
 * Remove Obsidian %%...%% comments outside fenced code blocks and inline code spans.
 */
export function stripObsidianComments(markdown: string): string {
  const lines = markdown.split(/\r?\n/);
  const output: string[] = [];
  let inFence = false;
  let fenceChar = "";
  let fenceLen = 0;
  let inBlockComment = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!inBlockComment) {
      const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
      if (fenceMatch?.[1]) {
        const ch = fenceMatch[1][0] ?? "`";
        const len = fenceMatch[1].length;
        if (!inFence) {
          inFence = true;
          fenceChar = ch;
          fenceLen = len;
        } else if (ch === fenceChar && len >= fenceLen && trimmed === ch.repeat(len)) {
          inFence = false;
        }
        output.push(line);
        continue;
      }
    }

    if (inFence) {
      output.push(line);
      continue;
    }

    let i = 0;
    let inCode = false;
    let codeTicks = 0;
    let result = "";

    while (i < line.length) {
      if (inBlockComment) {
        const endIdx = line.indexOf("%%", i);
        if (endIdx === -1) {
          i = line.length;
        } else {
          inBlockComment = false;
          i = endIdx + 2;
        }
        continue;
      }

      if (line[i] === "`") {
        let j = i;
        while (j < line.length && line[j] === "`") j++;
        const ticks = j - i;
        if (!inCode) {
          inCode = true;
          codeTicks = ticks;
        } else if (ticks === codeTicks) {
          inCode = false;
        }
        result += line.slice(i, j);
        i = j;
        continue;
      }

      if (!inCode && line[i] === "%" && line[i + 1] === "%") {
        inBlockComment = true;
        i += 2;
        continue;
      }

      result += line[i];
      i++;
    }

    // Avoid leaving behind an empty line if the entire line was a comment
    if (result.trim() === "" && line.trim().startsWith("%%")) {
      continue;
    }
    output.push(result);
  }

  return output.join("\n");
}

/**
 * Pre-scan headings from a markdown body so cross-note #Heading wikilinks
 * resolve to the exact deduplicated heading IDs.
 */
export function collectHeadings(body: string): HeadingItem[] {
  const cleaned = stripObsidianComments(body);
  const lines = cleaned.split(/\r?\n/);
  const headings: HeadingItem[] = [];
  const usedSlugs = new Map<string, number>();

  let inFence = false;
  let fenceChar = "";
  let fenceLen = 0;

  for (const line of lines) {
    const trimmed = line.trim();
    const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
    if (fenceMatch?.[1]) {
      const ch = fenceMatch[1][0] ?? "`";
      const len = fenceMatch[1].length;
      if (!inFence) {
        inFence = true;
        fenceChar = ch;
        fenceLen = len;
      } else if (ch === fenceChar && len >= fenceLen && trimmed === ch.repeat(len)) {
        inFence = false;
      }
      continue;
    }
    if (inFence) continue;

    const headingMatch = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!headingMatch) continue;

    const level = headingMatch[1]?.length ?? 1;
    const rawText = headingMatch[2] ?? "";
    const baseSlug = slugifyHeading(rawText);
    const count = usedSlugs.get(baseSlug) ?? 0;
    usedSlugs.set(baseSlug, count + 1);
    const slug = count === 0 ? baseSlug : `${baseSlug}-${count}`;

    headings.push({
      level,
      text: rawText.replace(/`([^`]+)`/g, "$1").trim(),
      slug,
    });
  }

  return headings;
}

function renderKatex(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return `<code class="math-error">${escapeHtml(tex)}</code>`;
  }
}

function isValidInlineMathDelim(state: StateInline, pos: number): { canOpen: boolean; canClose: boolean } {
  const prevChar = pos > 0 ? state.src.charCodeAt(pos - 1) : -1;
  const nextChar = pos + 1 <= state.posMax ? state.src.charCodeAt(pos + 1) : -1;

  let canOpen = true;
  let canClose = true;

  // Reject whitespace immediately after opening $ or before closing $
  if (prevChar === 0x20 /* space */ || prevChar === 0x09 /* tab */) {
    canClose = false;
  }
  if (nextChar === 0x20 || nextChar === 0x09) {
    canOpen = false;
  }
  // Reject closing $ followed immediately by a digit (currency like $5)
  if (nextChar >= 0x30 && nextChar <= 0x39) {
    canClose = false;
  }

  return { canOpen, canClose };
}

function mathInlineRule(state: StateInline, silent: boolean): boolean {
  const start = state.pos;
  if (state.src.charCodeAt(start) !== 0x24 /* $ */) return false;

  // Escaped \$
  if (start > 0 && state.src.charCodeAt(start - 1) === 0x5c /* \ */) {
    return false;
  }

  // Inline $$...$$ (e.g. display math inside a table cell or list)
  if (state.src.charCodeAt(start + 1) === 0x24) {
    let pos = start + 2;
    while (pos < state.posMax - 1) {
      if (
        state.src.charCodeAt(pos) === 0x24 &&
        state.src.charCodeAt(pos + 1) === 0x24 &&
        state.src.charCodeAt(pos - 1) !== 0x5c
      ) {
        const content = state.src.slice(start + 2, pos);
        if (!content.trim()) return false;
        if (!silent) {
          const token = state.push("math_inline_block", "math", 0);
          token.markup = "$$";
          token.content = content;
        }
        state.pos = pos + 2;
        return true;
      }
      pos++;
    }
    return false;
  }

  const openDelim = isValidInlineMathDelim(state, start);
  if (!openDelim.canOpen) return false;

  let pos = start + 1;
  while (pos < state.posMax) {
    if (state.src.charCodeAt(pos) === 0x5c /* \ */) {
      pos += 2;
      continue;
    }
    if (state.src.charCodeAt(pos) === 0x0a /* \n */) {
      return false;
    }
    if (state.src.charCodeAt(pos) === 0x24 /* $ */) {
      // Don't match empty $$
      if (pos === start + 1) return false;
      const closeDelim = isValidInlineMathDelim(state, pos);
      if (closeDelim.canClose) {
        const content = state.src.slice(start + 1, pos);
        if (!silent) {
          const token = state.push("math_inline", "math", 0);
          token.markup = "$";
          token.content = content;
        }
        state.pos = pos + 1;
        return true;
      }
    }
    pos++;
  }

  return false;
}

function mathBlockRule(
  state: StateBlock,
  startLine: number,
  endLine: number,
  silent: boolean,
): boolean {
  const pos = (state.bMarks[startLine] ?? 0) + (state.tShift[startLine] ?? 0);
  const max = state.eMarks[startLine] ?? 0;

  if (pos + 2 > max) return false;
  if (state.src.slice(pos, pos + 2) !== "$$") return false;

  const firstLine = state.src.slice(pos + 2, max).trim();

  // Single-line $$ ... $$
  if (firstLine.endsWith("$$") && firstLine.length >= 2) {
    const content = firstLine.slice(0, -2).trim();
    if (!silent) {
      const token = state.push("math_block", "math", 0);
      token.block = true;
      token.content = content;
      token.map = [startLine, startLine + 1];
      token.markup = "$$";
    }
    state.line = startLine + 1;
    return true;
  }

  // Multi-line $$ ... $$
  let nextLine = startLine;
  let found = false;
  let lastLineContent = "";

  while (nextLine + 1 < endLine) {
    nextLine++;
    const linePos = (state.bMarks[nextLine] ?? 0) + (state.tShift[nextLine] ?? 0);
    const lineMax = state.eMarks[nextLine] ?? 0;
    const lineText = state.src.slice(linePos, lineMax);
    const trimmed = lineText.trim();
    if (trimmed.endsWith("$$")) {
      lastLineContent = trimmed.slice(0, -2);
      found = true;
      break;
    }
  }

  if (!found) return false;

  if (!silent) {
    const middleLines = state.getLines(startLine + 1, nextLine, state.tShift[startLine] ?? 0, true);
    const content = [firstLine, middleLines, lastLineContent]
      .filter((part) => part.length > 0)
      .join("\n")
      .trim();

    const token = state.push("math_block", "math", 0);
    token.block = true;
    token.content = content;
    token.map = [startLine, nextLine + 1];
    token.markup = "$$";
  }

  state.line = nextLine + 1;
  return true;
}

function highlightInlineRule(state: StateInline, silent: boolean): boolean {
  const start = state.pos;
  if (
    state.src.charCodeAt(start) !== 0x3d /* = */ ||
    state.src.charCodeAt(start + 1) !== 0x3d
  ) {
    return false;
  }

  const end = state.src.indexOf("==", start + 2);
  if (end === -1 || end === start + 2) return false;

  const content = state.src.slice(start + 2, end);
  if (content.includes("\n")) return false;

  if (!silent) {
    const open = state.push("mark_open", "mark", 1);
    open.markup = "==";

    const text = state.push("text", "", 0);
    text.content = content;

    const close = state.push("mark_close", "mark", -1);
    close.markup = "==";
  }

  state.pos = end + 2;
  return true;
}

function wikilinkInlineRule(state: StateInline, silent: boolean): boolean {
  const start = state.pos;
  const src = state.src;

  const isEmbed =
    src.charCodeAt(start) === 0x21 /* ! */ &&
    src.charCodeAt(start + 1) === 0x5b /* [ */ &&
    src.charCodeAt(start + 2) === 0x5b;

  const isLink =
    !isEmbed &&
    src.charCodeAt(start) === 0x5b /* [ */ &&
    src.charCodeAt(start + 1) === 0x5b;

  if (!isEmbed && !isLink) return false;

  const innerStart = isEmbed ? start + 3 : start + 2;
  const closeIdx = src.indexOf("]]", innerStart);
  if (closeIdx === -1) return false;

  const inner = src.slice(innerStart, closeIdx);
  if (!inner || inner.includes("\n") || inner.includes("[[")) return false;

  if (!silent) {
    const token = state.push(isEmbed ? "obsidian_embed" : "obsidian_wikilink", "", 0);
    token.content = inner;
  }

  state.pos = closeIdx + 2;
  return true;
}

function splitWikiTargetAndAlias(raw: string): { target: string; alias?: string } {
  // Handle both "|" and "\|" (used by Obsidian inside GFM tables),
  // while ignoring pipes inside inline code backticks (e.g. `#Example: `(a|b)*abb``).
  let inBackticks = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "`") {
      inBackticks = !inBackticks;
      continue;
    }
    if (inBackticks) continue;

    if (ch === "\\" && raw[i + 1] === "|") {
      const target = raw.slice(0, i).trim();
      const alias = raw.slice(i + 2).trim();
      return { target, alias: alias || undefined };
    }
    if (ch === "|") {
      const target = raw.slice(0, i).trim();
      const alias = raw.slice(i + 1).trim();
      return { target, alias: alias || undefined };
    }
  }
  return { target: raw.trim() };
}

function resolveHeadingAnchor(
  entry: NoteLookupEntry | undefined,
  headingRaw: string,
): string {
  const normalized = headingRaw.trim().toLowerCase();
  const slugified = slugifyHeading(headingRaw);
  if (entry) {
    return (
      entry.headings.get(normalized) ??
      entry.headings.get(slugified) ??
      slugified
    );
  }
  return slugified;
}

const CALLOUT_TYPES: Record<string, { label: string; colorVar: string; icon: string }> = {
  note: {
    label: "Note",
    colorVar: "var(--callout-default, var(--color-blue))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  },
  info: {
    label: "Info",
    colorVar: "var(--callout-info, var(--color-blue))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  },
  tip: {
    label: "Tip",
    colorVar: "var(--callout-tip, var(--color-cyan))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  },
  hint: {
    label: "Hint",
    colorVar: "var(--callout-tip, var(--color-cyan))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
  },
  important: {
    label: "Important",
    colorVar: "var(--callout-important, var(--color-cyan))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  },
  example: {
    label: "Example",
    colorVar: "var(--callout-example, var(--color-purple))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
  },
  warning: {
    label: "Warning",
    colorVar: "var(--callout-warning, var(--color-orange))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
  },
  caution: {
    label: "Caution",
    colorVar: "var(--callout-warning, var(--color-orange))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
  },
  danger: {
    label: "Danger",
    colorVar: "var(--callout-error, var(--color-red))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  },
  error: {
    label: "Error",
    colorVar: "var(--callout-error, var(--color-red))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
  },
  bug: {
    label: "Bug",
    colorVar: "var(--callout-bug, var(--color-red))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/></svg>',
  },
  success: {
    label: "Success",
    colorVar: "var(--callout-success, var(--color-green))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  },
  question: {
    label: "Question",
    colorVar: "var(--callout-question, var(--color-orange))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>',
  },
  abstract: {
    label: "Abstract",
    colorVar: "var(--callout-summary, var(--color-cyan))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>',
  },
  summary: {
    label: "Summary",
    colorVar: "var(--callout-summary, var(--color-cyan))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>',
  },
  quote: {
    label: "Quote",
    colorVar: "var(--callout-quote, var(--text-muted))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>',
  },
  todo: {
    label: "Todo",
    colorVar: "var(--callout-todo, var(--color-blue))",
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>',
  },
};

function transformCalloutsCoreRule(state: StateCore): void {
  const tokens = state.tokens;
  for (let i = 0; i < tokens.length; i++) {
    const openToken = tokens[i];
    if (!openToken || openToken.type !== "blockquote_open") continue;

    // Find matching blockquote_close
    let depth = 0;
    let closeIdx = -1;
    for (let j = i; j < tokens.length; j++) {
      if (tokens[j]?.type === "blockquote_open") depth++;
      if (tokens[j]?.type === "blockquote_close") {
        depth--;
        if (depth === 0) {
          closeIdx = j;
          break;
        }
      }
    }
    if (closeIdx === -1) continue;

    // Inspect first inline token inside the first paragraph
    const pOpen = tokens[i + 1];
    const inlineTok = tokens[i + 2];
    const pClose = tokens[i + 3];
    if (
      pOpen?.type !== "paragraph_open" ||
      inlineTok?.type !== "inline" ||
      pClose?.type !== "paragraph_close"
    ) {
      continue;
    }

    const headerMatch = inlineTok.content.match(/^\[!([a-zA-Z0-9_-]+)\]([+-])?(?:[ \t]+([^\r\n]*))?(?:\r?\n([\s\S]*))?$/);
    if (!headerMatch) continue;

    const rawType = (headerMatch[1] ?? "note").toLowerCase();
    const fold = headerMatch[2] ?? "";
    const customTitle = headerMatch[3]?.trim() ?? "";
    const restInFirstParagraph = headerMatch[4] ?? "";

    const meta = CALLOUT_TYPES[rawType] ?? CALLOUT_TYPES.note!;
    const titleText = customTitle || meta.label;
    const isCollapsible = fold === "+" || fold === "-";
    const isOpen = fold !== "-";

    const calloutOpen = new state.Token("callout_open", isCollapsible ? "details" : "div", 1);
    calloutOpen.meta = {
      type: rawType,
      colorVar: meta.colorVar,
      icon: meta.icon,
      title: titleText,
      isCollapsible,
      isOpen,
    };

    const calloutClose = new state.Token("callout_close", isCollapsible ? "details" : "div", -1);
    calloutClose.meta = { isCollapsible };

    tokens[i] = calloutOpen;
    tokens[closeIdx] = calloutClose;

    if (restInFirstParagraph.trim()) {
      inlineTok.content = restInFirstParagraph;
      inlineTok.children = [];
      state.md.inline.parse(restInFirstParagraph, state.md, state.env, inlineTok.children);
    } else {
      // Remove the now-empty first paragraph tokens
      tokens.splice(i + 1, 3);
      closeIdx -= 3;
    }
  }
}

function transformTaskListsCoreRule(state: StateCore): void {
  const tokens = state.tokens;
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i]?.type !== "list_item_open") continue;
    const next = tokens[i + 1];
    const inlineTok = tokens[i + 2];
    if (next?.type !== "paragraph_open" || inlineTok?.type !== "inline") continue;

    const match = inlineTok.content.match(/^\[([ xX])\]\s+/);
    if (!match) continue;

    const checked = match[1]?.toLowerCase() === "x";
    tokens[i]!.attrJoin("class", "task-list-item");
    if (checked) {
      tokens[i]!.attrSet("data-task", "x");
    }

    const firstChild = inlineTok.children?.[0];
    if (firstChild && firstChild.type === "text" && firstChild.content.startsWith(match[0])) {
      firstChild.content = firstChild.content.slice(match[0].length);
      const checkboxToken = new state.Token("html_inline", "", 0);
      checkboxToken.content = `<input type="checkbox" class="task-list-item-checkbox" disabled${checked ? " checked" : ""} aria-label="Task status" /> `;
      inlineTok.children!.unshift(checkboxToken);
    }
  }
}

function extractPlainTextFromMarkdown(markdown: string): string {
  return stripObsidianComments(markdown)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$\n]+\$/g, " ")
    .replace(/!\[\[[^\]]+\]\]/g, " ")
    .replace(/\[\[([^\]|]+)\\?\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]#]+)#([^\]]+)\]\]/g, "$1 $2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^>\s*\[![^\]]+\][+-]?\s*/gm, "")
    .replace(/[#>*_`~|-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function renderObsidianMarkdown(
  body: string,
  ctx: RenderContext,
): RenderedMarkdown {
  const cleanedBody = stripObsidianComments(body);
  const headings: HeadingItem[] = [];
  const usedSlugs = new Map<string, number>();
  const outgoingLinks = new Set<string>();
  const mermaidErrors: string[] = [];
  let mermaidCount = 0;

  const md = new MarkdownIt({
    html: true,
    linkify: true,
    typographer: false,
    breaks: false,
  });

  // Register Obsidian & Math plugins
  md.block.ruler.before("fence", "math_block", mathBlockRule, {
    alt: ["paragraph", "reference", "blockquote", "list"],
  });
  md.inline.ruler.before("escape", "math_inline", mathInlineRule);
  md.inline.ruler.before("link", "obsidian_wikilink", wikilinkInlineRule);
  md.inline.ruler.before("emphasis", "obsidian_highlight", highlightInlineRule);
  md.core.ruler.after("inline", "obsidian_callouts", transformCalloutsCoreRule);
  md.core.ruler.after("obsidian_callouts", "obsidian_task_lists", transformTaskListsCoreRule);

  // Renderers: Math
  md.renderer.rules.math_inline = (tokens: Token[], idx: number) =>
    renderKatex(tokens[idx]?.content ?? "", false);

  md.renderer.rules.math_inline_block = (tokens: Token[], idx: number) =>
    `<span class="math-inline-block">${renderKatex(tokens[idx]?.content ?? "", true)}</span>`;

  md.renderer.rules.math_block = (tokens: Token[], idx: number) =>
    `<div class="math-block">${renderKatex(tokens[idx]?.content ?? "", true)}</div>\n`;

  // Renderer: Callouts
  md.renderer.rules.callout_open = (tokens: Token[], idx: number) => {
    const meta = tokens[idx]?.meta as {
      type: string;
      colorVar: string;
      icon: string;
      title: string;
      isCollapsible: boolean;
      isOpen: boolean;
    };
    const style = `--callout-color: ${meta.colorVar};`;
    if (meta.isCollapsible) {
      return `<details class="callout is-collapsible" data-callout="${escapeHtml(meta.type)}" style="${style}"${meta.isOpen ? " open" : ""}>
<summary class="callout-title"><span class="callout-icon">${meta.icon}</span><span class="callout-title-inner">${escapeHtml(meta.title)}</span><span class="callout-fold" aria-hidden="true"></span></summary>
<div class="callout-content">`;
    }
    return `<div class="callout" data-callout="${escapeHtml(meta.type)}" style="${style}">
<div class="callout-title"><span class="callout-icon">${meta.icon}</span><span class="callout-title-inner">${escapeHtml(meta.title)}</span></div>
<div class="callout-content">`;
  };

  md.renderer.rules.callout_close = (tokens: Token[], idx: number) => {
    const meta = tokens[idx]?.meta as { isCollapsible: boolean };
    return meta.isCollapsible ? `</div></details>\n` : `</div></div>\n`;
  };

  // Renderer: Wikilinks [[...]]
  md.renderer.rules.obsidian_wikilink = (tokens: Token[], idx: number) => {
    const raw = tokens[idx]?.content ?? "";
    const { target, alias } = splitWikiTargetAndAlias(raw);

    const hashIdx = target.indexOf("#");
    const notePart = hashIdx === -1 ? target : target.slice(0, hashIdx).trim();
    const headingPart = hashIdx === -1 ? "" : target.slice(hashIdx + 1).trim();

    // Same-page heading link: [[#Some Heading]] or [[#Some Heading|Alias]]
    if (!notePart && headingPart) {
      const currentEntry = ctx.noteLookup.get(normalizeLookupKey(ctx.currentSlug));
      const anchor = resolveHeadingAnchor(currentEntry, headingPart);
      const label = alias ?? headingPart;
      return `<a class="internal-link" href="#${escapeHtml(anchor)}">${escapeHtml(label)}</a>`;
    }

    const lookupKey = normalizeLookupKey(notePart);
    const entry = ctx.noteLookup.get(lookupKey) ?? ctx.noteLookup.get(normalizeLookupKey(basename(notePart)));

    if (!entry) {
      const label = alias ?? (headingPart ? `${notePart} › ${headingPart}` : notePart);
      return `<span class="internal-link is-unresolved" title="This linked note is not published">${escapeHtml(label)}</span>`;
    }

    if (entry.slug !== ctx.currentSlug) {
      outgoingLinks.add(entry.slug);
    }

    let href = `${ctx.notesBasePath}/${entry.slug}.html`;
    if (headingPart) {
      const anchor = resolveHeadingAnchor(entry, headingPart);
      href += `#${anchor}`;
    }

    const label = alias ?? (headingPart ? `${notePart} › ${headingPart}` : notePart);
    return `<a class="internal-link" href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
  };

  // Renderer: Embeds ![[...]]
  md.renderer.rules.obsidian_embed = (tokens: Token[], idx: number) => {
    const raw = tokens[idx]?.content ?? "";
    const { target, alias } = splitWikiTargetAndAlias(raw);
    const targetWithoutHash = target.split("#")[0]?.trim() ?? "";
    const ext = extname(targetWithoutHash).toLowerCase();

    if (IMAGE_EXTENSIONS.has(ext)) {
      const base = basename(targetWithoutHash).toLowerCase();
      const matchedFile = ctx.imageLookup.get(base);
      const srcFile = matchedFile ?? basename(targetWithoutHash);
      const src = `${ctx.imagesBasePath}/${encodePathSegments(srcFile)}`;

      let widthAttr = "";
      let heightAttr = "";
      let alt = basename(srcFile, ext);

      if (alias) {
        const sizeMatch = alias.match(/^(\d+)(?:x(\d+))?$/i);
        if (sizeMatch) {
          widthAttr = ` width="${sizeMatch[1]}"`;
          if (sizeMatch[2]) heightAttr = ` height="${sizeMatch[2]}"`;
        } else {
          alt = alias;
        }
      }

      return `<figure class="obsidian-embed-image"><img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" data-zoomable="true"${widthAttr}${heightAttr} /></figure>`;
    }

    // Embedded published note link card
    const entry = ctx.noteLookup.get(normalizeLookupKey(targetWithoutHash));
    if (entry) {
      if (entry.slug !== ctx.currentSlug) outgoingLinks.add(entry.slug);
      const label = alias ?? entry.title;
      return `<a class="obsidian-embed-note" href="${escapeHtml(`${ctx.notesBasePath}/${entry.slug}.html`)}"><span class="embed-badge">Note</span><span>${escapeHtml(label)}</span></a>`;
    }

    return `<span class="internal-link is-unresolved" title="Embedded item not published">${escapeHtml(alias ?? target)}</span>`;
  };

  // Renderer: Standard markdown images (rewrite local vault images to copied images folder)
  const defaultImageRender =
    md.renderer.rules.image ??
    ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));

  md.renderer.rules.image = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    if (token) {
      const srcIdx = token.attrIndex("src");
      if (srcIdx >= 0 && token.attrs) {
        const rawSrc = String(token.attrs[srcIdx]?.[1] ?? "");
        if (rawSrc && !/^(https?:|data:|\/)/i.test(rawSrc)) {
          let decoded = rawSrc;
          try {
            decoded = decodeURIComponent(rawSrc);
          } catch {
            // ignore
          }
          const matched = ctx.imageLookup.get(basename(decoded).toLowerCase());
          if (matched) {
            token.attrs[srcIdx]![1] = `${ctx.imagesBasePath}/${encodePathSegments(matched)}`;
          }
        }
      }
      token.attrSet("loading", "lazy");
      token.attrSet("data-zoomable", "true");
    }
    return defaultImageRender(tokens, idx, options, env, self);
  };

  // Renderer: Headings with deterministic IDs & anchor links
  md.renderer.rules.heading_open = (tokens, idx) => {
    const token = tokens[idx]!;
    const inlineToken = tokens[idx + 1];
    const level = Number(token.tag.slice(1)) || 1;
    const text = (inlineToken?.content ?? "").replace(/`([^`]+)`/g, "$1").trim();

    const baseSlug = slugifyHeading(inlineToken?.content ?? "");
    const count = usedSlugs.get(baseSlug) ?? 0;
    usedSlugs.set(baseSlug, count + 1);
    const slug = count === 0 ? baseSlug : `${baseSlug}-${count}`;

    headings.push({ level, text, slug });

    return `<${token.tag} id="${escapeHtml(slug)}" class="heading-anchor-target">`;
  };

  md.renderer.rules.heading_close = (tokens, idx) => {
    const token = tokens[idx]!;
    const latest = headings[headings.length - 1];
    const anchor = latest
      ? `<a class="heading-anchor" href="#${escapeHtml(latest.slug)}" aria-label="Link to section">#</a>`
      : "";
    return `${anchor}</${token.tag}>\n`;
  };

  // Renderer: Wrap tables for smooth horizontal scrolling on mobile
  md.renderer.rules.table_open = () => `<div class="table-wrapper"><table>\n`;
  md.renderer.rules.table_close = () => `</table></div>\n`;

  // Renderer: External links open in new tab safely
  const defaultLinkOpen =
    md.renderer.rules.link_open ??
    ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));

  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const href = String(token?.attrGet("href") ?? "");
    if (/^https?:\/\//i.test(href)) {
      token?.attrSet("target", "_blank");
      token?.attrSet("rel", "noopener noreferrer");
      token?.attrJoin("class", "external-link");
    }
    return defaultLinkOpen(tokens, idx, options, env, self);
  };

  // Renderer: Fenced code blocks -> Pele for Mermaid, Highlight.js for code
  md.renderer.rules.fence = (tokens, idx) => {
    const token = tokens[idx]!;
    const info = token.info.trim();
    const lang = (info.split(/\s+/)[0] ?? "").toLowerCase();
    const code = token.content;

    if (lang === "mermaid") {
      mermaidCount++;
      try {
        const result = renderPele(code);
        return `<figure class="mermaid-diagram pele" data-diagram-type="${escapeHtml(result.type)}" data-natural-width="${result.width}" data-natural-height="${result.height}">
  <div class="mermaid-toolbar">
    <span class="mermaid-badge">mermaid · ${escapeHtml(result.type)}</span>
    <div class="mermaid-controls">
      <button type="button" class="mermaid-ctrl-btn mermaid-zoom-out" title="Zoom out" aria-label="Zoom out">−</button>
      <button type="button" class="mermaid-ctrl-btn mermaid-zoom-reset" title="Reset zoom (Fit)" aria-label="Reset zoom">Fit</button>
      <button type="button" class="mermaid-ctrl-btn mermaid-zoom-in" title="Zoom in" aria-label="Zoom in">+</button>
      <button type="button" class="mermaid-ctrl-btn mermaid-expand-btn" title="Open larger interactive view" aria-label="Expand diagram">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
        <span>Expand</span>
      </button>
    </div>
  </div>
  <div class="mermaid-svg-wrap" role="button" tabindex="0" title="Click diagram to view larger (zoom & pan)">${result.svg}</div>
</figure>\n`;
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        mermaidErrors.push(msg);
        return `<div class="callout" data-callout="warning" style="--callout-color: var(--callout-warning);">
  <div class="callout-title"><span class="callout-title-inner">Diagram render fallback</span></div>
  <div class="callout-content"><pre class="code-block"><code>${escapeHtml(code)}</code></pre></div>
</div>\n`;
      }
    }

    let highlighted: string;
    const displayLang = lang || "text";
    if (lang && hljs.getLanguage(lang)) {
      highlighted = hljs.highlight(code, { language: lang, ignoreIllegals: true }).value;
    } else {
      highlighted = escapeHtml(code);
    }

    return `<div class="code-block-wrap">
  <div class="code-block-header">
    <span class="code-lang">${escapeHtml(displayLang)}</span>
    <button type="button" class="copy-code-btn" aria-label="Copy code">Copy</button>
  </div>
  <pre class="code-block"><code class="hljs language-${escapeHtml(displayLang)}">${highlighted}</code></pre>
</div>\n`;
  };

  const html = md.render(cleanedBody);
  const plainText = extractPlainTextFromMarkdown(body);

  return {
    html,
    headings,
    outgoingLinks: Array.from(outgoingLinks),
    mermaidCount,
    mermaidErrors,
    plainText,
  };
}
