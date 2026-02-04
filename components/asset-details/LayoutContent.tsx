import { Asset } from '@/types/asset';

export default function LayoutContent({ asset }: { asset: Asset }) {
  const meta: any = asset.metadata;

  return (
    <div className="space-y-6 text-sm">
      {/* Pages */}
      <section>
        <h4 className="font-semibold mb-2">Layout Pages</h4>
        <p>{meta.pages} pages</p>
      </section>

      {/* KPIs */}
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

      {/* Preview */}
      <section>
        <h4 className="font-semibold mb-2">Preview Layout</h4>
        <div className="h-40 border rounded flex items-center justify-center text-gray-400">
          Layout preview placeholder
        </div>
      </section>
    </div>
  );
}
