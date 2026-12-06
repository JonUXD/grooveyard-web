// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  // Production URL on Vercel. Used for the canonical and og:url tags.
  site: 'https://grooveyard.vercel.app',
});
