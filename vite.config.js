import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { siteContent, englishContent } from './src/content.js';

const escapeAttribute = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

export default defineConfig({
  base: './',
  input: {
    index: fileURLToPath(new URL('./index.html', import.meta.url)),
    en: fileURLToPath(new URL('./en.html', import.meta.url)),
  },
  plugins: [{
    name: 'portfolio-metadata',
    transformIndexHtml(html, context) {
      const content = context.filename.endsWith('en.html') ? englishContent : siteContent;
      const name = content.profile.name || (content.language === 'en' ? 'Your Portfolio' : '个人作品集');
      const title = `${name}${content.draft ? (content.language === 'en' ? ' · Layout Preview' : ' · 结构预览') : ''}`;
      return html
        .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttribute(title)}</title>`)
        .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeAttribute(content.profile.introduction)}">`)
        .replace(/<meta name="robots" content="[^"]*">/, `<meta name="robots" content="${content.draft ? 'noindex, nofollow' : 'index, follow'}">`);
    },
  }],
});
