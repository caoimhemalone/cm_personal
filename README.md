# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

## Starting the local projects

### WordPress CMS (`../wordpress_cms`)

This is a local WordPress site, not a Node/Vite app, so `npm run dev` does not start it. It runs in the **Local** desktop app.

#### First-time setup

1. Install and open [Local](https://localwp.com/) for macOS.
2. If `wordpress_cms` is already listed in Local, select it and click **Start site**.
3. If it is not listed, import the existing Local site files: zip the entire `wordpress_cms` folder (including `app`, `conf`, and `logs`), then drag the zip into Local or choose **Import** from the app menu. The folder includes the WordPress files and database dump needed for restoration.
4. After the import finishes, select the site and click **Start site**. Use the site URL and WordPress admin link shown in Local to open the site or sign in.

For Local’s official instructions, see [Install Local](https://localwp.com/help-docs/getting-started/installing-local/) and [restore from Local site files](https://localwp.com/help-docs/getting-started/how-to-import-a-wordpress-site-into-local/).

### `cm_personal` (this project)

From this directory, install dependencies once with `npm install`, then start the Vite development server with:

```sh
npm run dev
```

Open the local URL printed by Vite in your browser.
