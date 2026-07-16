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
  ]),
  {
    // references/templates/**: static design mockups loaded via <script> tags in
    // references/templates/Arcade Vault.html (React, ReactDOM and sibling
    // components are browser globals, not module imports declared per-file).
    files: ["references/templates/**/*.jsx"],
    rules: {
      "react/jsx-no-undef": ["error", { allowGlobals: true }],
    },
  },
]);

export default eslintConfig;
