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

### Google Analytics 4 through Google Tag Manager

The site uses the Tag Manager container `GTM-M2PJSV4R`. It loads only after a visitor allows analytics in the consent banner. The app sends a `portfolio_page_view` data-layer event for each React route.

To connect a GA4 property:

1. In Google Analytics, create a GA4 property and a Web data stream for `https://keyvah.dev`. Copy its Measurement ID (`G-...`).
2. In Google Tag Manager, create a **Google tag** with that Measurement ID and an **Initialization – All Pages** trigger. Set `send_page_view` to `false` so the app's route events are used.
3. Create a **Google Analytics: GA4 Event** tag with event name `page_view`. Set its `page_path`, `page_location`, and `page_title` parameters from Data Layer Variables of the same names. Trigger it on the custom event `portfolio_page_view`.
4. Publish the Tag Manager container.

The container ID is public and is already configured in the app. Before consent, neither Google Tag Manager nor the Analytics tag loads. After consent is withdrawn, the app sends denied consent, stops sending route events, and removes GA cookies it can access. Google's instructions: [create a GA4 property and web stream](https://support.google.com/analytics/answer/9304153) and [configure consent mode](https://developers.google.com/tag-platform/security/guides/consent).
