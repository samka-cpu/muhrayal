// eslint.config.mjs
import js from "@eslint/js";
import next from "eslint-config-next";
import react from "eslint-plugin-react";
import tseslint from "@typescript-eslint/eslint-plugin";

export default [
  js.configs.recommended,
  next(),
  {
    plugins: {
      react,
      "@typescript-eslint": tseslint,
    },
    rules: {
      "react/jsx-filename-extension": ["warn", { extensions: [".js", ".jsx", ".ts", ".tsx"] }],
      "react/react-in-jsx-scope": "off",
      "jsx-a11y/anchor-is-valid": "off",
      "react/jsx-props-no-spreading": "off",
      "no-underscore-dangle": "off",
      "jsx-a11y/label-has-associated-control": "off",
      "import/extensions": [
        "error",
        "ignorePackages",
        {
          js: "never",
          jsx: "never",
          ts: "never",
          tsx: "never",
        },
      ],
    },
    settings: {
      "import/resolver": {
        node: {
          extensions: [".js", ".jsx", ".ts", ".tsx"],
        },
      },
    },
  },
];
