import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // 1. Base JavaScript recommended rules
  js.configs.recommended,

  // 2. React recommended rules (Flat Config format)
  pluginReact.configs.flat.recommended,

  // 3. React JSX Runtime rules (Disables the "React must be in scope" error)
  pluginReact.configs.flat["jsx-runtime"],

  // 4. Specific file targeting and global variables
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    languageOptions: {
      globals: {
			...globals.browser,
			API_URI: "readonly",
			process: "readonly"
		}
    }
  }
]);
