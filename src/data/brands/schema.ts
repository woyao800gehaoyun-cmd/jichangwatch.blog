export type BillingCycle = 'monthly' | 'yearly' | 'one-time';
export type VerificationStatus = '已核验' | '部分核验' | '待核验';

export interface BrandPlan {
  name: string;
  price: string;
  traffic: string;
  billingCycle: BillingCycle;
  trafficCycle: string;
  featured?: boolean;
  notes?: string;
}

export interface BrandRecord {
  /** 品牌名称 */
  name: string;
  /** 品牌标识（URL slug，全局唯一） */
  slug: string;
  /** 品牌简介 */
  summary: string;
  /** 官方网站（无核验资料时留空） */
  officialUrl?: string;
  /** 注册链接（必须原样保存，不得擅自篡改参数） */
  registerUrl?: string;
  /** 专属优惠码 */
  promoCode?: string;
  /** 首推套餐简述 */
  featuredPlanNote?: string;
  /** 排名理由简述 */
  rankingReason?: string;
  /** 对应深度评测文章 slug */
  reviewSlug?: string;
  /** 套餐列表 */
  plans: BrandPlan[];
  /** 线路类型，如 中转、BGP、直连、IPLC、IEPL */
  lineTypes: string[];
  /** 支持协议，如 SS、V2Ray、Trojan、VLESS、Hysteria2 */
  protocols: string[];
  /** 支持客户端 */
  clients: string[];
  /** IP 类型，如 原生IP、家宽IP、住宅IP、机房IP */
  ipTypes: string[];
  /** 服务特点 */
  highlights: string[];
  /** 适用人群 */
  bestFor: string[];
  /** 优势 */
  pros: string[];
  /** 局限性 */
  cons: string[];
  /** 资料来源 */
  dataSource: string;
  /** 核验状态 */
  verificationStatus: VerificationStatus;
  /** 最近核验日期 (YYYY-MM-DD) */
  lastVerifiedAt: string;
  /** 更新时间 (YYYY-MM-DD) */
  updatedAt: string;
  /** 推荐状态 */
  recommended: boolean;
  /** CTA 开关 */
  ctaEnabled: boolean;
  /** 可选：项目独立展示顺序（数字越小越靠前；不代表性能排名） */
  displayOrder?: number;
  /** 可选：扩展评测观察正文段落 */
  editorialReview?: string[];
}

export const BILLING_CYCLE_ORDER: Record<BillingCycle, number> = {
  monthly: 1,
  yearly: 2,
  'one-time': 3,
};

export const BILLING_CYCLE_LABEL: Record<BillingCycle, string> = {
  monthly: '月付',
  yearly: '年付',
  'one-time': '一次性',
};

/**
 * 全局商业展示默认顺序（仅在项目未指定独立 displayOrder 时作为回退顺序使用）。
 * 注意：商业展示顺序不等于性能排名。
 */
export const DEFAULT_COMMERCIAL_ORDER: readonly string[] = [
  '暮光加速',
  '飞猫云',
  '微风网络',
  '大佬云',
];

export function sortPlansByCycle(plans: BrandPlan[]): BrandPlan[] {
  return [...plans].sort(
    (a, b) =>
      (BILLING_CYCLE_ORDER[a.billingCycle] ?? 99) -
      (BILLING_CYCLE_ORDER[b.billingCycle] ?? 99)
  );
}
