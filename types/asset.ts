export type AssetType = 'KPI' | 'DATAVIZ' | 'LAYOUT' | 'STORYBOARD';

export interface Asset {
  id: string;
  name: string;
  description: string;
  type: AssetType;
  hasAccess: boolean;
  isFavorite: boolean;
  lastUpdated: string;
  usageCount: number;

  metadata: KPIAsset | DataVizAsset | LayoutAsset | StoryboardAsset;
}

export interface KPIAsset {
  businessQuestions: string[];
  calculation: string;
  metrics: string[];
  visualsAvailable: string[];
  affiliates: string[];
}

export interface DataVizAsset {
  kpisUsed: string[];
  context: string;
}

export interface LayoutAsset {
  pages: number;
  kpisUsed: string[];
}

export interface StoryboardAsset {
  coupledKpis: string[];
  affiliates: string[];
}
