import rss from '@astrojs/rss';
import { postUrl, getPosts, postImage, SITE } from '../lib/site';
export async function GET(context) {
  const posts = (await getPosts()).slice(0, 30);
  return rss({ title: SITE.title, description: SITE.description, site: context.site,
    items: posts.map(p => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: postUrl(p),
      ...(postImage(p.data.image) ? { enclosure: { url: new URL(p.data.image, context.site).href, type: p.data.image.endsWith('.png') ? 'image/png' : 'image/jpeg', length: 0 } } : {}) })) });
}
