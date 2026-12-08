// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: set SITE_URL (e.g. https://user.github.io) and BASE_PATH (e.g. /repo-name)
// in the deploy workflow. For a user/organisation site (user.github.io) leave BASE_PATH as "/".
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
