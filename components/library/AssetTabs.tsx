import { AssetType } from '@/types/asset';

const tabs: { label: string; value: AssetType | 'ALL' }[] = [
  { label: 'Featured', value: 'ALL' },
  { label: 'KPI', value: 'KPI' },
  { label: 'Dataviz', value: 'DATAVIZ' },   // ✅ ADDED
  { label: 'Layouts', value: 'LAYOUT' },
  { label: 'Storyboards', value: 'STORYBOARD' },
];

interface Props {
  active: AssetType | 'ALL';
  onChange: (value: AssetType | 'ALL') => void;
}

export default function AssetTabs({ active, onChange }: Props) {
  return (
    <div className="flex gap-2 mb-6 flex-wrap">
      {tabs.map((tab) => (
        <button
          key={tab.label}
          onClick={() => onChange(tab.value)}
          className={`px-4 py-1.5 rounded-full text-sm border transition
            ${
              active === tab.value
                ? 'bg-black text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
