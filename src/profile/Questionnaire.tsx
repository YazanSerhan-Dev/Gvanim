import { useState } from 'react'
import { useNavigate } from 'react-router'
import { texts } from '../texts'
import { useProfile } from './ProfileContext'
import StepImportance from './StepImportance'
import StepIntro from './StepIntro'
import StepThresholds from './StepThresholds'

const QUESTION_STEPS = 3
const TOTAL_STEPS = 4 // step 4 is the result: the family's colour page

export default function Questionnaire() {
  const { profile } = useProfile()
  const [step, setStep] = useState(1)
  const navigate = useNavigate()
  const t = texts.questionnaire

  // Step 1 needs a track before moving on
  const canContinue = step !== 1 || profile.track !== null

  function goNext() {
    if (step < QUESTION_STEPS) {
      setStep(step + 1)
      window.scrollTo(0, 0)
    } else {
      navigate('/result')
    }
  }

  function goBack() {
    setStep(step - 1)
    window.scrollTo(0, 0)
  }

  return (
    <section className="mx-auto max-w-2xl">
      <p className="text-sm text-slate-500">{t.stepOf(step, TOTAL_STEPS)}</p>
      <div className="mt-2 mb-8 h-2 rounded-full bg-slate-200">
        <div className="h-2 rounded-full bg-blue-700 transition-all" style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
      </div>

      {step === 1 && <StepIntro />}
      {step === 2 && <StepImportance />}
      {step === 3 && <StepThresholds />}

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
          className="rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {step < QUESTION_STEPS ? t.next : t.finish}
        </button>
      </div>
      {!canContinue && <p className="mt-3 text-end text-sm text-slate-500">{t.chooseTrackFirst}</p>}

      <p className="mt-8 text-xs text-slate-500">{t.privacyNote}</p>
    </section>
  )
}
