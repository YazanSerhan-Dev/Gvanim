import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { usePageTitle } from '../components/usePageTitle'
import { texts } from '../texts'
import { useProfile } from './ProfileContext'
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

export default function Questionnaire() {
  const { profile } = useProfile()
  const [step, setStep] = useState(1)
  const navigate = useNavigate()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const movedByUser = useRef(false)

  const { title, subtitle, Content } = STEPS[step - 1]
  usePageTitle(`${title} (${t.stepOf(step, TOTAL_STEPS)})`)

  // After Back or Continue, move the keyboard focus to the new step's heading, so screen readers announce it.
  // Not on the first load, so we don't jump the focus before the user did anything.
  useEffect(() => {
    if (movedByUser.current) {
      headingRef.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }, [step])

  // Step 1 needs a track before moving on
  const canContinue = step !== 1 || profile.track !== null

  function goNext() {
    if (step < STEPS.length) {
      movedByUser.current = true
      setStep(step + 1)
    } else {
      navigate('/result')
    }
  }

  function goBack() {
    movedByUser.current = true
    setStep(step - 1)
  }

  return (
    <section className="mx-auto max-w-2xl">
      {/* The visible text is hidden from screen readers because the progress bar below already says it */}
      <p className="text-sm text-slate-500" aria-hidden="true">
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
        <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-bold text-blue-950 focus:outline-none">
          {title}
        </h1>
        <p className="mt-2 text-slate-600">{subtitle}</p>
      </div>

      <Content />

      <div className="mt-10 flex items-center justify-between gap-3">
        {step > 1 ? (
          <button
            type="button"
            onClick={goBack}
            className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium hover:border-blue-400"
          >
            {t.back}
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={goNext}
          disabled={!canContinue}
          aria-describedby={canContinue ? undefined : 'continue-hint'}
          className="rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {step < STEPS.length ? t.next : t.finish}
        </button>
      </div>
      {!canContinue && (
        <p id="continue-hint" className="mt-3 text-end text-sm text-slate-600">
          {t.chooseTrackFirst}
        </p>
      )}

      <p className="mt-8 text-xs text-slate-600">{t.privacyNote}</p>
    </section>
  )
}
