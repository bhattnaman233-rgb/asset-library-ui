import { Asset } from '@/types/asset';

export default function DataVizContent({ asset }: { asset: Asset }) {
  const meta: any = asset.metadata;

  return (
    <div className="space-y-6 text-sm">
      {/* KPIs Used */}
      <section>
        <h4 className="font-semibold mb-2">KPIs Used</h4>
        <div className="flex gap-2 flex-wrap">
          {meta.kpisUsed.map((kpi: string) => (
            <span
              key={kpi}
              className="px-2 py-1 text-xs bg-gray-100 rounded"
            >
              {kpi}
            </span>
          ))}
        </div>
      </section>

      {/* Context */}
      <section>
        <h4 className="font-semibold mb-2">Asset Context</h4>
        <p className="text-gray-600">{meta.context}</p>
      </section>

      {/* Chart Placeholder */}
      <section>
        <h4 className="font-semibold mb-2">Chart Preview</h4>
        <div className="h-40 border rounded flex items-center justify-center text-gray-400">
          Chart preview placeholder
        </div>
      </section>

      {/* Interaction */}
      <button className="px-4 py-2 border rounded text-sm">
        Interact with chart
      </button>
    </div>
  );
}
