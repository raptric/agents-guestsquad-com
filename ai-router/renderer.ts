// Node.js only — not for use in Edge middleware
import path from "path";
import { aiRouterConfig } from "./config";

const ALLOWED_FILES = new Set(aiRouterConfig.routes.map((r) => r.contentFile));
const CONTENT_DIR = path.join(process.cwd(), "ai-router", "content");

export async function loadSemanticContent(contentFile: string): Promise<string | null> {
  // Safe registry check — only allow filenames from config
  if (!ALLOWED_FILES.has(contentFile)) {
    console.error(`[ai-router] Blocked attempt to load unregistered file: ${contentFile}`);
    return null;
  }

  // Additional path safety — no traversal
  const basename = path.basename(contentFile);
  if (basename !== contentFile) {
    console.error(`[ai-router] Path traversal attempt blocked: ${contentFile}`);
    return null;
  }

  const filePath = path.join(CONTENT_DIR, basename);

  try {
    const fs = await import("fs/promises");
    return await fs.readFile(filePath, "utf-8");
  } catch {
    return null;
  }
}

export async function contentFileExists(contentFile: string): Promise<boolean> {
  if (!ALLOWED_FILES.has(contentFile)) return false;
  const filePath = path.join(CONTENT_DIR, path.basename(contentFile));
  try {
    const fs = await import("fs/promises");
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}
