import YAML from "yaml";

export interface NoteFrontmatter {
  publish: boolean;
  title?: string;
  tags: string[];
  folders: string[];
  lecturers: string[];
  course?: string;
  status?: string;
  date?: string;
  importance?: string;
  aiGenerated: boolean;
  related: string[];
  aliases: string[];
  raw: Record<string, unknown>;
}

export interface ParsedMarkdownFile {
  frontmatter: NoteFrontmatter;
  body: string;
}

const FRONTMATTER_REGEX = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => (item === null || item === undefined ? "" : String(item).trim()))
      .filter(Boolean);
  }
  if (typeof value === "string" && value.trim()) {
    return value
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
  }
  return [];
}

function toOptionalString(value: unknown): string | undefined {
  if (value === null || value === undefined) return undefined;
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  const str = String(value).trim();
  return str.length > 0 ? str : undefined;
}

function toBoolean(value: unknown): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    return value.trim().toLowerCase() === "true";
  }
  return false;
}

export function parseFrontmatter(content: string): ParsedMarkdownFile {
  const match = content.match(FRONTMATTER_REGEX);
  if (!match) {
    return {
      frontmatter: {
        publish: false,
        tags: [],
        folders: [],
        lecturers: [],
        aiGenerated: false,
        related: [],
        aliases: [],
        raw: {},
      },
      body: content,
    };
  }

  const yamlText = match[1] ?? "";
  const body = content.slice(match[0].length);

  let parsed: Record<string, unknown> = {};
  try {
    const doc = YAML.parse(yamlText);
    if (doc && typeof doc === "object" && !Array.isArray(doc)) {
      parsed = doc as Record<string, unknown>;
    }
  } catch {
    // Fallback minimal check if YAML has unusual syntax
    const publishMatch = yamlText.match(/^publish:\s*(true|false)\b/m);
    if (publishMatch) {
      parsed.publish = publishMatch[1] === "true";
    }
  }

  const tags = Array.from(
    new Set(
      toStringArray(parsed.tags).map((t) => t.replace(/^#/, "").trim()),
    ),
  );

  const folders = toStringArray(parsed.Folders ?? parsed.folders);
  const lecturers = toStringArray(parsed.lecturers ?? parsed.lecturer);
  const related = toStringArray(parsed.related);
  const aliases = toStringArray(parsed.aliases ?? parsed.alias);

  const date =
    toOptionalString(parsed["start date"]) ??
    toOptionalString(parsed.created) ??
    toOptionalString(parsed.date);

  const status = toOptionalString(parsed.status) ?? toOptionalString(parsed.state);

  return {
    frontmatter: {
      publish: toBoolean(parsed.publish),
      title: toOptionalString(parsed.title),
      tags,
      folders,
      lecturers,
      course: toOptionalString(parsed.course),
      status,
      date,
      importance: toOptionalString(parsed.importance),
      aiGenerated: toBoolean(parsed.ai_generated ?? parsed.aiGenerated),
      related,
      aliases,
      raw: parsed,
    },
    body,
  };
}

export function isNotePublished(content: string): boolean {
  return parseFrontmatter(content).frontmatter.publish === true;
}

export function extractFirstHeading(body: string): string | undefined {
  const lines = body.split(/\r?\n/);
  let inFence = false;
  for (const line of lines) {
    if (/^(`{3,}|~{3,})/.test(line.trim())) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = line.match(/^#\s+(.+?)\s*#*\s*$/);
    if (m?.[1]) {
      return m[1].replace(/`([^`]+)`/g, "$1").trim();
    }
  }
  return undefined;
}
