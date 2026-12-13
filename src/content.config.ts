import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    category: z.enum([
      'recommendations', // 机场推荐与选购
      'brands',          // 品牌观察与对比
      'lines',           // 线路图鉴
      'ip-types',        // IP类型指南
      'protocols',       // 协议百科
      'clients',         // 客户端中心
      'tutorials',       // 使用教程
      'troubleshooting', // 故障排查
    ]),
    cluster: z.string(),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()).default([]),
    directAnswer: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    isPillar: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    platform: z.enum(['Windows', 'macOS', 'Android', 'iOS', 'Linux', '通用']).optional(),
    faq: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
    howToSteps: z
      .array(
        z.object({
          name: z.string(),
          text: z.string(),
        })
      )
      .default([]),
    relatedSlugs: z.array(z.string()).default([]),
    references: z
      .array(
        z.object({
          title: z.string(),
          note: z.string().optional(),
          url: z.string().optional(),
        })
      )
      .default([]),
    historicalNote: z.string().optional(),
  }),
});

export const collections = { articles };
