// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serves this repo at https://joshualbala.github.io/portfolio-site/.
// Every link goes through import.meta.env.BASE_URL, so changing `base` here
// (for example to '/' if the repo becomes joshualbala.github.io) is enough.
export default defineConfig({
  site: 'https://joshualbala.github.io',
  base: '/portfolio-site/',
  trailingSlash: 'always',
});
