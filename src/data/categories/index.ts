export type ArticleCategory =
  | 'recommendations'
  | 'brands'
  | 'lines'
  | 'ip-types'
  | 'protocols'
  | 'clients'
  | 'tutorials'
  | 'troubleshooting';

export interface CategoryMeta {
  id: ArticleCategory;
  name: string;
  shortName: string;
  href: string;
  tagline: string;
  description: string;
  code: string;
}

export const CATEGORIES: Record<ArticleCategory, CategoryMeta> = {
  recommendations: {
    id: 'recommendations',
    name: '机场推荐与选购',
    shortName: '机场推荐',
    href: '/recommendations/',
    tagline: '2026机场推荐、梯子推荐与选购决策框架',
    description: '围绕2026机场推荐、梯子推荐、套餐计费模型与选购评估方法，帮助读者建立清晰的选择标准。',
    code: 'REC-01',
  },
  brands: {
    id: 'brands',
    name: '机场品牌观察',
    shortName: '品牌观察',
    href: '/brands/',
    tagline: '品牌资料档案、套餐拆解与横向对比研究',
    description: '以资料核验与结构化记录的方式观察机场品牌，追踪套餐结构、协议兼容性与服务变化。',
    code: 'BRD-02',
  },
  lines: {
    id: 'lines',
    name: '线路观察室',
    shortName: '线路图鉴',
    href: '/lines/',
    tagline: '中转、BGP、直连、IPLC 与 IEPL 线路技术解析',
    description: '拆解机场常用网络传输架构，讲清国内入口转发、多线BGP融合、直连路由及专线之间的真实差异。',
    code: 'NET-03',
  },
  'ip-types': {
    id: 'ip-types',
    name: 'IP 类型指南',
    shortName: 'IP类型',
    href: '/ip-types/',
    tagline: '原生IP、家宽IP、住宅IP与机房IP判别方法',
    description: '从 ASN 归属、WHOIS 注册信息到风控特征，全面解析不同落地 IP 类型的本质区别与适用场景。',
    code: 'IPX-04',
  },
  protocols: {
    id: 'protocols',
    name: '代理协议百科',
    shortName: '协议百科',
    href: '/protocols/',
    tagline: 'SS、SSR、V2Ray、Trojan、VLESS 与 sing-box 详解',
    description: '深入浅出梳理主流代理协议的加密模型、传输伪装、客户端生态与兼容演进。',
    code: 'PRT-05',
  },
  clients: {
    id: 'clients',
    name: '客户端中心',
    shortName: '客户端中心',
    href: '/clients/',
    tagline: 'Windows、macOS、Android、iOS 与 Linux 代理工具选型',
    description: '覆盖五大操作系统的代理客户端对比、维护状态核验与下载配置建议。',
    code: 'CLI-06',
  },
  tutorials: {
    id: 'tutorials',
    name: '机场使用教程',
    shortName: '使用教程',
    href: '/tutorials/',
    tagline: '订阅导入、分流规则、Clash 与小火箭实操指南',
    description: '手把手讲解 Clash Verge、V2RayN、v2rayNG、Shadowrocket、Quantumult X、Stash 与 sing-box 配置步骤。',
    code: 'TUT-07',
  },
  troubleshooting: {
    id: 'troubleshooting',
    name: '故障观察室',
    shortName: '故障排查',
    href: '/troubleshooting/',
    tagline: '连接失败、订阅失效、配置错误与节点异常排障',
    description: '用结构化排查清单定位机场使用过程中的网络、DNS、客户端内核与订阅拉取问题。',
    code: 'FIX-08',
  },
};

export const CATEGORY_LIST = Object.values(CATEGORIES);
