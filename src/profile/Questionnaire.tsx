import { useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { usePageTitle } from '../components/usePageTitle'
import { texts } from '../texts'
import { useProfile } from '../store/ProfileContext'
import StepImportance from './StepImportance'
import StepIntro from './StepIntro'
import StepThresholds from './StepThresholds'

const t = texts.questionnaire

// The questionnaire's steps, in order. To add, remove or reorder a step, change this list.
const STEPS = [
  { title: t.intro.title, subtitle: t.intro.subtitle, Content: StepIntro },
  { title: t.importance.title, subtitle: t.importance.subtitle, Content: StepImportance },
  { title: t.thresholds.title, subtitle: t.thresholds.subtitle, Content: StepThresholds },
]
const TOTAL_STEPS = STEPS.length + 1 // the last step is the result: the family's colour page

// ?step=2 → 2. Anything missing or out of range → 1.
function parseStep(value: string | null): number {
  const step = Number(value)
  return Number.isInteger(step) && step >= 1 && step <= STEPS.length ? step : 1
}

export default function Questionnaire() {
  const { profile, dispatch } = useProfile()
  const navigate = useNavigate()
  const headingRef = useRef<HTMLHeadingElement>(null)

  // The step lives in the URL (?step=2), so the phone's Back button returns to the previous step,
  // and a refresh or a link keeps the place. Without a track, only step 1 makes sense.
  const [searchParams, setSearchParams] = useSearchParams()
  const step = profile.track === null ? 1 : parseStep(searchParams.get('step'))

  const { title, subtitle, Content } = STEPS[step - 1]
  usePageTitle(`${title} (${t.stepOf(step, TOTAL_STEPS)})`)

  // When the step changes (Continue, Back, or the browser's Back), move the keyboard focus to the new
  // step's heading so screen readers announce it. Not on the first load: the user hasn't done anything yet.
  const previousStep = useRef(step)
  useEffect(() => {
    if (previousStep.current === step) return
    previousStep.current = step
    headingRef.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [step])

  // Step 1 needs a track before moving on
  const canContinue = step !== 1 || profile.track !== null

  function goToStep(nextStep: number) {
    // A new history entry per step, so Back works step by step
    setSearchParams({ step: String(nextStep) })
  }

  function goNext() {
    if (!canContinue) return // the button stays reachable (aria-disabled) so the hint can be heard
    if (step < STEPS.length) {
      goToStep(step + 1)
    } else {
      navigate('/result')
    }
  }

  function clearAnswers() {
    if (window.confirm(t.clearConfirm)) {
      dispatch({ type: 'reset' })
      goToStep(1)
    }
  }

  return (
    <section className="mx-auto max-w-2xl">
      {/* The visible text is hidden from screen readers because the progress bar below already says it */}
      <p className="text-sm text-slate-600" aria-hidden="true">
        {t.stepOf(step, TOTAL_STEPS)}
      </p>
      <div
        role="progressbar"
        aria-label={t.progressLabel}
        aria-valuemin={1}
        aria-valuemax={TOTAL_STEPS}
        aria-valuenow={step}
        aria-valuetext={t.stepOf(step, TOTAL_STEPS)}
        className="mt-2 mb-8 h-2 rounded-full bg-slate-200"
      >
        <div className="h-2 rounded-full bg-blue-700 transition-all" style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
      </div>

      <div className="mb-8">
        {/* tabIndex={-1}: the heading can receive focus from code, but Tab doesn't stop on it */}
        <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-bold text-blue-950">
          {title}
        </h1>
        <p className="mt-2 text-slate-600">{subtitle}</p>
      </div>

      <Content />

      <div className="mt-10 flex items-center justify-between gap-3">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => goToStep(step - 1)}
            className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium hover:border-blue-400"
          >
            {t.back}
          </button>
        ) : (
          <span />
        )}
        {/* aria-disabled instead of disabled: a disabled button can't be focused, so keyboard and
            screen-reader users would never hear why they can't continue */}
        <button
          type="button"
          onClick={goNext}
          aria-disabled={!canContinue}
          aria-describedby={canContinue ? undefined : 'continue-hint'}
          className="rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800 aria-disabled:cursor-not-allowed aria-disabled:bg-slate-400"
        >
          {step < STEPS.length ? t.next : t.finish}
        </button>
      </div>
      {!canContinue && (
        <p id="continue-hint" className="mt-3 text-end text-sm text-slate-600">
          {t.chooseTrackFirst}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <p>{t.privacyNote}</p>
        <button type="button" onClick={clearAnswers} className="underline hover:text-blue-800">
          {t.clearAnswers}
        </button>
      </div>
    </section>
  )
}
