module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
  ],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  plugins: ["react", "react-hooks"],
  rules: {
    "no-undef": "error",            // catch missing variables/imports
    "react/jsx-no-undef": "error",  // catch missing React components
    "react/react-in-jsx-scope": "off", // React 17+ doesn’t need `import React`
  },
  settings: {
    react: {
      version: "detect",
    },
  },
};
