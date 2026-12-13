import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '@data/site';

export async function GET(context: APIContext) {
  const articles = (await getCollection('articles')).sort(
    (a, b) => b.data.updatedAt.localeCompare(a.data.updatedAt) || a.data.order - b.data.order
  );

  return rss({
    title: SITE.homeTitle,
    description: SITE.homeDescription,
    site: context.site ?? SITE.url,
    customData: '<language>zh-CN</language>',
    items: articles.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.publishedAt),
      description: post.data.description,
      link: `/articles/${post.id}/`,
    })),
  });
}
