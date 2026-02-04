import { Asset } from '@/types/asset';

export default function AssetCard({
  asset,
  onClick
}: {
  asset: Asset;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white border rounded-xl p-4 hover:shadow-md transition"
    >
      <h3 className="font-semibold">{asset.name}</h3>
      <p className="text-sm text-gray-500">{asset.description}</p>

      <div className="flex justify-between mt-3 text-xs text-gray-400">
        <span>{asset.type}</span>
        <span>{asset.lastUpdated}</span>
      </div>

      {!asset.hasAccess && (
        <span className="text-xs text-red-500 mt-2 block">
          Request Access
        </span>
      )}
    </div>
  );
}
