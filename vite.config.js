import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const htmlFiles = [
  ...readdirSync('.', { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
    .map((entry) => entry.name),
  ...readdirSync('pages', { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
    .map((entry) => `pages/${entry.name}`),
];

const input = Object.fromEntries(
  htmlFiles.map((file) => [file.replace(/\.html$/, ''), resolve(file)]),
);

export default defineConfig({
  base: '/',
  publicDir: 'public',
  build: {
    rollupOptions: { input },
  },
});
