import { realpathSync } from "node:fs";
import path from "path";
import { defineConfig } from "vitest/config";

// On case-insensitive drives (Windows/WSL) the shell can hand us a differently
// cased cwd than the real one. Vite would then resolve modules under that
// spelling while Node resolves them under the canonical spelling, loading
// packages such as React twice. Pin the Vite root to the canonical path.
const projectRoot = realpathSync.native(process.cwd());

export default defineConfig({
  root: projectRoot,
  resolve: {
    alias: {
      "@": path.resolve(projectRoot, "./src"),
    },
    dedupe: ["react", "react-dom"],
  },
});
