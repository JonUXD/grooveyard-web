// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  // TODO: set the real URL once hosting is decided (needed for canonical + og:url),
  // e.g. 'https://jonuxd.github.io' with base: '/grooveyard-web'.
  // site: '',
});
