import { cpSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';

const root = import.meta.dirname;
const reactPages = ['index.html', 'catalog.html', 'account.html', 'cart.html'];
const staticPages = readdirSync(root).filter(file => file.endsWith('.html') && !reactPages.includes(file));

export default defineConfig({
  base: './',
  server: { host: '127.0.0.1' },
  build: {
    rolldownOptions: { input: reactPages.map(file => join(root, file)) },
  },
  plugins: [{
    name: 'copy-shop-files',
    writeBundle({ dir }) {
      for (const file of [...staticPages, 'js', 'css', 'images', 'sitemap.xml']) {
        cpSync(join(root, file), join(dir, file), {
          recursive: true,
          filter: source => !source.endsWith('.jsx'),
        });
      }
    },
  }],
});
