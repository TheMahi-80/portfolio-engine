import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/consistent-type-imports": "error",
    },
  },
  {
    // Zone rule: the engine reads client data only through load-config.ts,
    // so every component gets validated, typed config instead of raw imports.
    files: ["src/core/**/*.{ts,tsx}", "src/presets/**/*.ts", "src/app/**/*.{ts,tsx}"],
    ignores: ["src/core/lib/load-config.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@client/*", "**/client/*"],
              message:
                "Read client data through getConfig() from @/core/lib/load-config, never import client/ directly.",
            },
          ],
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "public/assets/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
