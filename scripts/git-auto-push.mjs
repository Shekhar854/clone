import { watch } from "node:fs";
import { execSync } from "node:child_process";
import path from "node:path";

const ROOT_DIR = process.cwd();
const DEBOUNCE_MS = 3000;
const IGNORED_PREFIXES = [".git", ".next", "node_modules", ".vscode"];

let timer = null;
let isSyncing = false;
let pendingResync = false;

function shouldIgnore(filename) {
  if (!filename) return true;
  const normalized = filename.split(path.sep).join("/");
  if (normalized.endsWith(".DS_Store") || normalized.endsWith(".tsbuildinfo")) {
    return true;
  }
  return IGNORED_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`)
  );
}

function syncToGitHub() {
  if (isSyncing) {
    pendingResync = true;
    return;
  }
  isSyncing = true;
  pendingResync = false;

  try {
    const status = execSync("git status --porcelain", {
      cwd: ROOT_DIR,
      encoding: "utf8",
    }).trim();

    if (!status) {
      return;
    }

    const files = status
      .split("\n")
      .map((line) => line.slice(3).trim())
      .slice(0, 3);
    const summary =
      files.join(", ") + (status.split("\n").length > 3 ? ", ..." : "");

    execSync("git add -A", { cwd: ROOT_DIR, stdio: "inherit" });
    execSync(
      `git commit -m ${JSON.stringify(`chore: auto-sync (${summary})`)}`,
      { cwd: ROOT_DIR, stdio: "inherit" }
    );
    execSync("git push origin main", { cwd: ROOT_DIR, stdio: "inherit" });

    console.log(`[auto-push] Pushed at ${new Date().toLocaleTimeString()}: ${summary}`);
  } catch (err) {
    console.error("[auto-push] Sync failed:", err?.message || err);
  } finally {
    isSyncing = false;
    if (pendingResync) {
      scheduleSync();
    }
  }
}

function scheduleSync() {
  if (timer) clearTimeout(timer);
  timer = setTimeout(syncToGitHub, DEBOUNCE_MS);
}

console.log(`[auto-push] Watching ${ROOT_DIR} for changes (pushing to origin/main)...`);

// Sync any existing uncommitted changes on startup
syncToGitHub();

watch(ROOT_DIR, { recursive: true }, (_eventType, filename) => {
  if (shouldIgnore(filename)) return;
  scheduleSync();
});
