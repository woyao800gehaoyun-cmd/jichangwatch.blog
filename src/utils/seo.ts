import { SITE } from '@data/site';

export function buildCanonical(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withSlash = clean.endsWith('/') || clean.includes('.') ? clean : `${clean}/`;
  return new URL(withSlash, SITE.url).toString();
}

export function buildOrganizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.brandName,
    url: `${SITE.url}/`,
    logo: `${SITE.url}/favicon.svg`,
    description: SITE.homeDescription,
  };
}

export function buildWebSiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.brandName,
    alternateName: '2026机场推荐｜机场观察',
    url: `${SITE.url}/`,
    inLanguage: SITE.lang,
    description: SITE.homeDescription,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/search/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function buildBreadcrumbLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonical(item.href),
    })),
  };
}

export function buildArticleLd(params: {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  updatedAt: string;
  section: string;
  keywords?: string[];
  type?: 'Article' | 'BlogPosting';
}) {
  return {
    '@context': 'https://schema.org',
    '@type': params.type ?? 'Article',
    headline: params.title,
    description: params.description,
    inLanguage: SITE.lang,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': params.url,
    },
    image: `${SITE.url}${SITE.ogImage}`,
    datePublished: params.publishedAt,
    dateModified: params.updatedAt,
    articleSection: params.section,
    keywords: params.keywords?.join(', '),
    author: {
      '@type': 'Organization',
      name: `${SITE.brandName}编辑部`,
      url: `${SITE.url}/about/`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.brandName,
      url: `${SITE.url}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/favicon.svg`,
      },
    },
  };
}

export function buildFaqLd(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildHowToLd(params: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
}) {
  if (!params.steps.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: params.name,
    description: params.description,
    step: params.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function buildItemListLd(params: {
  name: string;
  description?: string;
  items: { name: string; url: string; description?: string }[];
}) {
  if (!params.items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: params.name,
    description: params.description,
    numberOfItems: params.items.length,
    itemListElement: params.items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: item.url.startsWith('http') ? item.url : buildCanonical(item.url),
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function countChineseChars(text: string): number {
  const cleaned = text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#>*_\-\[\]\(\)|]/g, ' ');
  const zhMatches = cleaned.match(/[\u4e00-\u9fa5]/g);
  return zhMatches ? zhMatches.length : 0;
}

export function estimateReadingMinutes(text: string): number {
  const chars = countChineseChars(text);
  return Math.max(2, Math.ceil(chars / 420));
}
