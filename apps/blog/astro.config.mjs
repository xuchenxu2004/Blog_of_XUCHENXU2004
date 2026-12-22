import { defineConfig } from 'astro/config';
export default defineConfig({output: 'static', cacheDir: './.cache/astro', vite: { cacheDir: './.cache/vite' }});
