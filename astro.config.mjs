import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isNetlify = process.env.NETLIFY === 'true';

export default defineConfig({
  site: isNetlify
    ? 'https://basplib.netlify.app'
    : 'https://basp-group.github.io',

  base: isNetlify ? '/' : '/BASPLib/',

  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        usePolling: true
      }
    }
  }
});