import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeSections from './src/lib/rehype-sections.mjs';
// noindex გვერდები (ძიება, 3-ზე ნაკლებჩანაწერიანი თეგები) საიტის რუკაში არ უნდა მოხვდეს: აგებულ HTML-ს ვამოწმებთ
const indexable = (page) => {
  const file = new URL(`./dist${decodeURIComponent(new URL(page).pathname)}index.html`, import.meta.url);
  return !existsSync(file) || !readFileSync(file, 'utf8').includes('<meta name="robots" content="noindex');
};
export default defineConfig({
  site: 'https://genius.ge',
  integrations: [sitemap({ filter: indexable })],
  markdown: { rehypePlugins: [rehypeSections] },
});
