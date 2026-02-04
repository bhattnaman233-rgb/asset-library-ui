import { Asset } from '@/types/asset';

export default function KPIContent({ asset }: { asset: Asset }) {
  const meta: any = asset.metadata;

  return (
    <div className="space-y-6 text-sm">
      {/* Business Questions */}
      <section>
        <h4 className="font-semibold mb-2">Business Questions</h4>
        <ul className="list-disc ml-5 space-y-1">
          {meta.businessQuestions.map((q: string, i: number) => (
            <li key={i}>{q}</li>
          ))}
        </ul>
      </section>

      {/* Metric IDs */}
      <section>
        <h4 className="font-semibold mb-2">Metric IDs</h4>
        <div className="flex gap-2 flex-wrap">
          {meta.metrics.map((m: string) => (
            <span
              key={m}
              className="px-2 py-1 text-xs bg-gray-100 rounded"
            >
              {m}
            </span>
          ))}
        </div>
      </section>

      {/* Calculation */}
      <section>
        <h4 className="font-semibold mb-2">Calculation</h4>
        <code className="block bg-gray-50 p-3 rounded text-xs">
          {meta.calculation}
        </code>
      </section>

      {/* Visuals */}
      <section>
        <h4 className="font-semibold mb-2">Visuals Available</h4>
        <div className="flex gap-2">
          {meta.visualsAvailable.map((v: string) => (
            <span key={v} className="text-xs px-2 py-1 border rounded">
              {v}
            </span>
          ))}
        </div>
      </section>

      {/* Affiliates */}
      <section>
        <h4 className="font-semibold mb-2">Affiliate Applicability</h4>
        <p>{meta.affiliates.join(', ')}</p>
      </section>
    </div>
  );
}
