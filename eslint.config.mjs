import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "scripts/**",
    // Prebuilt libraries shipped with the standalone portfolio demos.
    "public/project-demos/**/js/*.min.js",
    "public/project-demos/**/js/{jquery,waypoints,fslightbox}.js",
  ]),
]);

export default eslintConfig;
