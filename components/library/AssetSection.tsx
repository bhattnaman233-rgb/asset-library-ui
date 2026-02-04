import { Asset } from '@/types/asset';
import AssetCard from './AssetCard';

interface Props {
  title: string;
  assets: Asset[];
  onSelect: (asset: Asset) => void;
}

export default function AssetSection({ title, assets, onSelect }: Props) {
  if (assets.length === 0) {
    return (
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        <p className="text-gray-400 text-sm">
          No assets found. Try adjusting your search.
        </p>
      </div>
    );
  }

  return (
    <div className="mb-10">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {assets.map((asset) => (
          <AssetCard
            key={asset.id}
            asset={asset}
            onClick={() => onSelect(asset)}
          />
        ))}
      </div>
    </div>
  );
}
