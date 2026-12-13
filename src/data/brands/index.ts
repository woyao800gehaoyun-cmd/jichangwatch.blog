import {
  DEFAULT_COMMERCIAL_ORDER,
  sortPlansByCycle,
  type BrandRecord,
} from './schema';

// 动态读取 src/data/brands/entries/ 下所有 JSON 品牌档案
// 新增品牌只需放入一个新的 .json 文件，系统自动生成详情页、列表、筛选与对比数据
const brandModules = import.meta.glob<{ default: BrandRecord }>('./entries/*.json', {
  eager: true,
});

function normalizeBrand(raw: BrandRecord): BrandRecord {
  return {
    ...raw,
    plans: sortPlansByCycle(raw.plans ?? []),
    lineTypes: raw.lineTypes ?? [],
    protocols: raw.protocols ?? [],
    clients: raw.clients ?? [],
    ipTypes: raw.ipTypes ?? [],
    highlights: raw.highlights ?? [],
    bestFor: raw.bestFor ?? [],
    pros: raw.pros ?? [],
    cons: raw.cons ?? [],
  };
}

function sortBrands(brands: BrandRecord[]): BrandRecord[] {
  return [...brands].sort((a, b) => {
    const hasExplicitA = typeof a.displayOrder === 'number';
    const hasExplicitB = typeof b.displayOrder === 'number';
    if (hasExplicitA && hasExplicitB) {
      return (a.displayOrder as number) - (b.displayOrder as number);
    }
    if (hasExplicitA) return -1;
    if (hasExplicitB) return 1;

    const idxA = DEFAULT_COMMERCIAL_ORDER.indexOf(a.name);
    const idxB = DEFAULT_COMMERCIAL_ORDER.indexOf(b.name);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return 0;
  });
}

export function getAllBrands(): BrandRecord[] {
  const loaded = Object.values(brandModules)
    .map((mod) => mod?.default)
    .filter((item): item is BrandRecord => Boolean(item && item.slug && item.name))
    .map(normalizeBrand);
  return sortBrands(loaded);
}

export function getRecommendedBrands(): BrandRecord[] {
  return getAllBrands().filter((b) => b.recommended);
}

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return getAllBrands().find((b) => b.slug === slug);
}

export function getBrandsByLineType(lineType: string): BrandRecord[] {
  const key = lineType.toLowerCase();
  return getAllBrands().filter((b) =>
    b.lineTypes.some((t) => t.toLowerCase().includes(key))
  );
}

export function getBrandsByBillingCycle(cycle: 'monthly' | 'yearly' | 'one-time'): BrandRecord[] {
  return getAllBrands().filter((b) => b.plans.some((p) => p.billingCycle === cycle));
}

export function formatFieldOrPending(value?: string | string[]): string {
  if (!value) return '待核验';
  if (Array.isArray(value)) {
    return value.length > 0 ? value.join(' / ') : '待核验';
  }
  return value.trim() ? value : '待核验';
}
