import { Asset } from '@/types/asset';

export const assets: Asset[] = [
  {
    id: '1',
    name: 'Revenue Growth',
    description: 'Tracks YoY revenue performance',
    type: 'KPI',
    hasAccess: true,
    isFavorite: false,
    lastUpdated: '2024-07-23',
    usageCount: 2485,
    metadata: {
      businessQuestions: ['Is revenue growing YoY?'],
      calculation: '(Current - Previous) / Previous',
      metrics: ['Revenue', 'Growth %'],
      visualsAvailable: ['Line', 'Bar'],
      affiliates: ['Global']
    }
  },
  {
    id: '2',
    name: 'Sales Trend Chart',
    description: 'Visualizes sales over time',
    type: 'DATAVIZ',
    hasAccess: true,
    isFavorite: false,
    lastUpdated: '2024-07-20',
    usageCount: 1320,
    metadata: {
      kpisUsed: ['Revenue Growth'],
      context: 'Used to analyze sales movement trends'
    }
  },
  {
    id: '3',
    name: 'Executive Dashboard',
    description: 'High-level executive KPI overview',
    type: 'LAYOUT',
    hasAccess: true,
    isFavorite: false,
    lastUpdated: '2024-07-18',
    usageCount: 890,
    metadata: {
      pages: 3,
      kpisUsed: ['Revenue Growth']
    }
  },
  {
    id: '4',
    name: 'QBR Storyboard',
    description: 'Quarterly business review presentation',
    type: 'STORYBOARD',
    hasAccess: false,
    isFavorite: false,
    lastUpdated: '2024-07-15',
    usageCount: 410,
    metadata: {
      coupledKpis: ['Revenue Growth'],
      affiliates: ['EMEA']
    }
  }
];
