import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const isStorybook = process.argv.some((arg) => arg.includes("storybook"));

export default defineConfig({
  plugins: [react()],
  ...(!isStorybook
    ? {
        build: {
          lib: {
            entry: {
              index: resolve(import.meta.dirname, "src/index.ts"),
              "icons/index": resolve(
                import.meta.dirname,
                "src/icons/index.ts",
              ),
              "tokens/index": resolve(
                import.meta.dirname,
                "src/tokens/index.ts",
              ),
            },
            formats: ["es"],
            fileName: (_format, entryName) => `${entryName}.js`,
          },
          rollupOptions: {
            external: [
              "react",
              "react-dom",
              "react/jsx-runtime",
              "@mui/material",
              "@mui/icons-material",
              "@emotion/react",
              "@emotion/styled",
              "dayjs",
              "react-image-crop",
              /^react\//,
              /^@mui\//,
              /^@emotion\//,
              /^dayjs\//,
              /^react-image-crop\//,
            ],
            output: {
              banner: (chunk) =>
                chunk.name === "index" || chunk.name === "icons/index"
                  ? '"use client";\n'
                  : "",
            },
          },
          sourcemap: true,
          emptyOutDir: false,
        },
      }
    : {}),
});
