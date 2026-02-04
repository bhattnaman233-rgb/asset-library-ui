import { Asset } from '@/types/asset';

export default function StoryboardContent({ asset }: { asset: Asset }) {
  const meta: any = asset.metadata;

  return (
    <div className="space-y-6 text-sm">
      {/* Coupled KPIs */}
      <section>
        <h4 className="font-semibold mb-2">Coupled KPIs & Filters</h4>
        <ul className="list-disc ml-5 space-y-1">
          {meta.coupledKpis.map((kpi: string) => (
            <li key={kpi}>{kpi}</li>
          ))}
        </ul>
      </section>

      {/* Affiliates */}
      <section>
        <h4 className="font-semibold mb-2">Applicable Affiliates</h4>
        <p>{meta.affiliates.join(', ')}</p>
      </section>

    </div>
  );
}
