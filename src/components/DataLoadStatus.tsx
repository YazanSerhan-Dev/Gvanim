import { texts } from '../texts'

interface DataLoadStatusProps {
  status: 'loading' | 'error'
  onRetry: () => void
}

// What a screen shows while its data is loading, or when loading failed.
// role="status" and role="alert" make screen readers announce the message when it appears.
export default function DataLoadStatus({ status, onRetry }: DataLoadStatusProps) {
  if (status === 'loading') {
    return (
      <p role="status" className="rounded-xl bg-white p-6 text-center text-slate-600">
        {texts.loading.settlements}
      </p>
    )
  }

  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-900">
      <p>{texts.loading.error}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-lg bg-red-700 px-5 py-2 font-medium text-white hover:bg-red-800"
      >
        {texts.loading.retry}
      </button>
    </div>
  )
}
