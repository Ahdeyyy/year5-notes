import { existsSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { buildSite } from "./build.ts";
import { syncVaultContent } from "./sync.ts";

interface CliFlags {
  notesDir?: string;
  imagesDir?: string;
  themeDir?: string;
  contentDir: string;
  repoThemeDir: string;
  outDir: string;
  siteTitle?: string;
  port: number;
  serve: boolean;
  help: boolean;
}

const REPO_ROOT = resolve(import.meta.dir, "..");

function printHelp(): void {
  console.log(`School Notes Publisher & Static Site Generator

Usage:
  bun run index.ts <command> [options]

Commands:
  publish   Sync published notes, images, and theme from source folders, then build HTML
  sync      Only copy publish:true notes, referenced images, and theme into the repo
  build     Build static HTML site from local content/ and theme/ folders
  serve     Preview the built static site locally

Options:
  --notes-dir <path>       Source directory containing Markdown notes (env: SCHOOL_NOTES_DIR)
  --images-dir <path>      Source directory containing attached images (env: SCHOOL_IMAGES_DIR)
  --theme-dir <path>       Source Obsidian Baseline theme folder (env: SCHOOL_THEME_DIR)
  --content-dir <path>     Local repo content directory (default: ./content)
  --repo-theme-dir <path>  Local repo theme directory (default: ./theme/baseline)
  --out-dir <path>         Static HTML output directory (default: ./dist)
  --title <string>         Site title (default: "Year 5 School Notes")
  --serve                  Start local preview server after build/publish
  --port <number>          Preview server port (default: 4173)
  -h, --help               Show this help message
`);
}

function parseArgs(argv: string[]): { command: string; flags: CliFlags } {
  let command = "build";
  let startIdx = 0;

  const first = argv[0];
  if (first && !first.startsWith("-")) {
    command = first;
    startIdx = 1;
  }

  const flags: CliFlags = {
    notesDir: process.env.SCHOOL_NOTES_DIR,
    imagesDir: process.env.SCHOOL_IMAGES_DIR,
    themeDir: process.env.SCHOOL_THEME_DIR,
    contentDir: resolve(REPO_ROOT, "content"),
    repoThemeDir: resolve(REPO_ROOT, "theme", "baseline"),
    outDir: resolve(REPO_ROOT, "dist"),
    siteTitle: process.env.SCHOOL_SITE_TITLE,
    port: 4173,
    serve: false,
    help: false,
  };

  for (let i = startIdx; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg) continue;

    if (arg === "-h" || arg === "--help") {
      flags.help = true;
      continue;
    }
    if (arg === "--serve") {
      flags.serve = true;
      continue;
    }

    const next = argv[i + 1];
    switch (arg) {
      case "--notes-dir":
        if (!next) throw new Error("Missing value for --notes-dir");
        flags.notesDir = next;
        i++;
        break;
      case "--images-dir":
        if (!next) throw new Error("Missing value for --images-dir");
        flags.imagesDir = next;
        i++;
        break;
      case "--theme-dir":
        if (!next) throw new Error("Missing value for --theme-dir");
        flags.themeDir = next;
        i++;
        break;
      case "--content-dir":
        if (!next) throw new Error("Missing value for --content-dir");
        flags.contentDir = resolve(next);
        i++;
        break;
      case "--repo-theme-dir":
        if (!next) throw new Error("Missing value for --repo-theme-dir");
        flags.repoThemeDir = resolve(next);
        i++;
        break;
      case "--out-dir":
        if (!next) throw new Error("Missing value for --out-dir");
        flags.outDir = resolve(next);
        i++;
        break;
      case "--title":
        if (!next) throw new Error("Missing value for --title");
        flags.siteTitle = next;
        i++;
        break;
      case "--port":
        if (!next) throw new Error("Missing value for --port");
        flags.port = Number(next) || 4173;
        i++;
        break;
      default:
        throw new Error(`Unknown option: ${arg}`);
    }
  }

  return { command, flags };
}

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".ico": "image/x-icon",
};

function startPreviewServer(outDir: string, port: number): void {
  const root = resolve(outDir);
  const server = Bun.serve({
    port,
    fetch(req) {
      const url = new URL(req.url);
      let pathname = decodeURIComponent(url.pathname);
      if (pathname === "/" || pathname === "") pathname = "/index.html";

      const candidate = resolve(root, `.${pathname}`);
      if (!candidate.startsWith(root)) {
        return new Response("Forbidden", { status: 403 });
      }

      if (existsSync(candidate) && statSync(candidate).isFile()) {
        const mime = MIME_TYPES[extname(candidate).toLowerCase()] ?? "application/octet-stream";
        return new Response(Bun.file(candidate), {
          headers: { "Content-Type": mime },
        });
      }

      const notFound = join(root, "404.html");
      if (existsSync(notFound)) {
        return new Response(Bun.file(notFound), {
          status: 404,
          headers: { "Content-Type": "text/html; charset=utf-8" },
        });
      }
      return new Response("Not Found", { status: 404 });
    },
  });

  console.log(`Preview server running at http://localhost:${server.port}`);
}

export function runCli(argv: string[]): void {
  const { command, flags } = parseArgs(argv);

  if (flags.help || command === "help") {
    printHelp();
    return;
  }

  if (command === "sync" || command === "publish") {
    if (!flags.notesDir) {
      throw new Error(
        "Missing source notes directory. Pass --notes-dir <path> or set SCHOOL_NOTES_DIR.",
      );
    }

    const syncRes = syncVaultContent({
      notesDir: flags.notesDir,
      imagesDir: flags.imagesDir,
      themeDir: flags.themeDir,
      contentDir: flags.contentDir,
      repoThemeDir: flags.repoThemeDir,
    });

    console.log(`Synced ${syncRes.publishedNotes.length} published note(s):`);
    for (const note of syncRes.publishedNotes) {
      console.log(`  - ${note}`);
    }
    console.log(`Synced ${syncRes.copiedImages.length} referenced image(s).`);
    if (syncRes.missingImages.length > 0) {
      console.warn(`Warning: ${syncRes.missingImages.length} referenced image(s) not found:`);
      for (const img of syncRes.missingImages) {
        console.warn(`  ! ${img}`);
      }
    }
    if (syncRes.copiedThemeFiles.length > 0) {
      console.log(`Copied Obsidian Baseline theme (${syncRes.copiedThemeFiles.join(", ")}).`);
    }
  }

  if (command === "build" || command === "publish") {
    const start = performance.now();
    const buildRes = buildSite({
      contentDir: flags.contentDir,
      repoThemeDir: flags.repoThemeDir,
      outDir: flags.outDir,
      siteTitle: flags.siteTitle,
    });
    const elapsedMs = Math.round(performance.now() - start);

    console.log(
      `Built ${buildRes.noteCount} note(s), ${buildRes.imageCount} image(s), and ${buildRes.mermaidCount} Pele Mermaid diagram(s) in ${elapsedMs}ms -> ${buildRes.outDir}`,
    );
    if (buildRes.mermaidErrors.length > 0) {
      console.warn(`Mermaid render warnings (${buildRes.mermaidErrors.length}):`);
      for (const err of buildRes.mermaidErrors) {
        console.warn(`  ! ${err}`);
      }
    }

    if (flags.serve) {
      startPreviewServer(flags.outDir, flags.port);
    }
    return;
  }

  if (command === "serve" || command === "preview") {
    if (!existsSync(join(flags.outDir, "index.html"))) {
      buildSite({
        contentDir: flags.contentDir,
        repoThemeDir: flags.repoThemeDir,
        outDir: flags.outDir,
        siteTitle: flags.siteTitle,
      });
    }
    startPreviewServer(flags.outDir, flags.port);
    return;
  }

  throw new Error(`Unknown command: ${command}. Run with --help for usage.`);
}
