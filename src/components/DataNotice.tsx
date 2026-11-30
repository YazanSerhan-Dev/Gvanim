import type { DataLayer } from '../domain/settlements'
import { texts } from '../texts'

function formatDate(isoDate: string): string {
  const date = new Date(isoDate)
  return Number.isNaN(date.getTime()) ? isoDate : new Intl.DateTimeFormat(texts.locale).format(date)
}

// Shown on every screen that displays data: where it comes from and when it was updated (spec principle P-5),
// and a clear warning when the values are synthetic demo data, so nobody mistakes them for real facts.
export default function DataNotice({ layer }: { layer: DataLayer }) {
  const t = texts.dataNotice

  return (
    <div
      className={`rounded-xl p-4 text-sm ${
        layer.synthetic ? 'border border-amber-300 bg-amber-50 text-amber-950' : 'bg-slate-100 text-slate-700'
      }`}
    >
      {layer.synthetic && (
        <p>
          <strong>{t.synthetic}:</strong> {t.syntheticExplanation}
        </p>
      )}
      <p className={layer.synthetic ? 'mt-1' : undefined}>
        {t.source}: {layer.source} · {t.updated}: {formatDate(layer.updatedAt)}
      </p>
    </div>
  )
}
