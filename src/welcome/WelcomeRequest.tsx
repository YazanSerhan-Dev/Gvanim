import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import { usePageTitle } from '../components/usePageTitle'
import type { DomainId } from '../domain/domains'
import { allWeightsEqual, rankDomains } from '../domain/weights'
import { CONTACT_TIMES, createEmptyWelcomeForm, validateWelcomeForm } from '../domain/welcome'
import type { WelcomeErrors, WelcomeField, WelcomeFormValues } from '../domain/welcome'
import { matchSettlements, whyHere } from '../matching/engine'
import { useSettlementData } from '../services/useSettlementData'
import { submitWelcomeRequest } from '../services/welcomeService'
import type { WelcomeRequest as Request } from '../services/welcomeService'
import { useProfile } from '../store/ProfileContext'
import { texts } from '../texts'

const t = texts.welcome
const TOP_COUNT = 3

const input = 'mt-1 w-full rounded-lg border border-slate-400 bg-white p-2.5 text-base focus:border-blue-700'

// The message for each field's problem
function errorText(field: WelcomeField, problem: 'required' | 'invalid'): string {
  if (field === 'phone') return problem === 'invalid' ? t.errors.phoneInvalid : t.errors.phoneRequired
  if (field === 'email') return t.errors.emailInvalid
  return t.errors[field]
}

// The WELCOME support request (project spec: "explicit consent before anything is sent")
export default function WelcomeRequest() {
  const { profile } = useProfile()
  const { state } = useSettlementData()
  usePageTitle(t.title)

  const [values, setValues] = useState<WelcomeFormValues>(createEmptyWelcomeForm)
  const [errors, setErrors] = useState<WelcomeErrors>({})
  const [done, setDone] = useState(false)
  const errorSummary = useRef<HTMLDivElement>(null)

  // What would be sent besides the contact details: only results the family already saw on the site
  const hasProfile = profile.track !== null && !allWeightsEqual(profile.weights)
  const leadingDomains: DomainId[] = hasProfile
    ? rankDomains(profile.weights).filter((domain) => profile.weights[domain.id] > 0).slice(0, 2).map((domain) => domain.id)
    : []
  const top =
    hasProfile && state.status === 'ready'
      ? matchSettlements(profile, state.data.settlements, texts.locale).matches.slice(0, TOP_COUNT)
      : []

  function update<K extends keyof WelcomeFormValues>(key: K, value: WelcomeFormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault() // there is no page to submit to: the form is handled here
    const found = validateWelcomeForm(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      // Move focus to the list of problems, so keyboard and screen-reader users hear what to fix
      requestAnimationFrame(() => errorSummary.current?.focus())
      return
    }

    const { consent, ...contact } = values
    void consent // checked above: nothing is sent without it
    const request: Request = {
      contact,
      track: profile.track,
      leadingDomains,
      topSettlements: top.map((result) => ({
        id: result.settlement.id,
        name: result.settlement.name,
        reasons: whyHere(result).map((strength) => strength.domain),
      })),
    }
    await submitWelcomeRequest(request)
    setValues(createEmptyWelcomeForm()) // contact details are not kept on the screen after sending
    setDone(true)
  }

  if (done) {
    return (
      <section className="mx-auto max-w-xl space-y-4 py-8 text-center">
        <h1 className="text-3xl font-bold text-blue-950">{t.doneTitle}</h1>
        <p role="status" className="rounded-xl bg-amber-50 p-4 text-amber-950">{t.doneSimulated}</p>
        <Link to="/match" className="inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800">
          {t.backToMatches}
        </Link>
      </section>
    )
  }

  const errorList = (Object.entries(errors) as [WelcomeField, 'required' | 'invalid'][])
  const describedBy = (field: WelcomeField) => (errors[field] ? `${field}-error` : undefined)

  return (
    <section className="mx-auto max-w-xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-blue-950">{t.title}</h1>
        <p className="mt-2 text-slate-600">{t.intro}</p>
        <p className="mt-2 text-sm font-medium text-amber-800">{t.prototypeNote}</p>
      </div>

      {errorList.length > 0 && (
        <div ref={errorSummary} tabIndex={-1} role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-900">
          <p className="font-bold">{t.errorsTitle}</p>
          <ul className="mt-1 list-disc ps-5 text-sm">
            {errorList.map(([field, problem]) => (
              <li key={field}>{errorText(field, problem)}</li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-xl border border-slate-200 bg-white p-5">
        <label className="block">
          <span className="font-medium">{t.fullName}</span>
          <input
            id="fullName"
            className={input}
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => update('fullName', event.target.value)}
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={describedBy('fullName')}
          />
          {errors.fullName && <span id="fullName-error" className="text-sm text-red-800">{errorText('fullName', errors.fullName)}</span>}
        </label>

        <label className="block">
          <span className="font-medium">{t.phone}</span>
          <input
            id="phone"
            type="tel"
            dir="ltr"
            className={`${input} text-end`}
            autoComplete="tel"
            inputMode="tel"
            placeholder={t.phoneHint}
            value={values.phone}
            onChange={(event) => update('phone', event.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy('phone')}
          />
          {errors.phone && <span id="phone-error" className="text-sm text-red-800">{errorText('phone', errors.phone)}</span>}
        </label>

        <label className="block">
          <span className="font-medium">{t.email}</span>
          <input
            id="email"
            type="email"
            dir="ltr"
            className={`${input} text-end`}
            autoComplete="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy('email')}
          />
          {errors.email && <span id="email-error" className="text-sm text-red-800">{errorText('email', errors.email)}</span>}
        </label>

        <fieldset>
          <legend className="font-medium">{t.contactTime}</legend>
          <div className="mt-2 flex flex-wrap gap-3">
            {CONTACT_TIMES.map((time) => (
              <label key={time} className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2">
                <input
                  type="radio"
                  name="contactTime"
                  className="size-4 accent-blue-700"
                  checked={values.contactTime === time}
                  onChange={() => update('contactTime', time)}
                />
                {t.contactTimes[time]}
              </label>
            ))}
          </div>
        </fieldset>

        {/* Exactly what will be passed on, before the family agrees to it */}
        <div className="rounded-xl bg-slate-50 p-4 text-sm">
          <p className="font-bold">{t.sentTitle}</p>
          <ul className="mt-1 list-disc space-y-0.5 ps-5 text-slate-700">
            <li>{t.sentContact}</li>
            {hasProfile && profile.track !== null ? (
              <>
                <li>{t.sentTrack(texts.tracks[profile.track].name)}</li>
                <li>{t.sentColor(leadingDomains.map((id) => texts.domains[id].name).join(' + '))}</li>
                {top.length > 0 && (
                  <>
                    <li>{t.sentTop(top.map((result) => result.settlement.name).join(', '))}</li>
                    <li>{t.sentReasons}</li>
                  </>
                )}
              </>
            ) : (
              <li>{t.sentNoProfile}</li>
            )}
          </ul>
        </div>

        <label className="flex items-start gap-2">
          <input
            id="consent"
            type="checkbox"
            className="mt-1 size-4 accent-blue-700"
            checked={values.consent}
            onChange={(event) => update('consent', event.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describedBy('consent')}
          />
          <span>
            {t.consent}
            {errors.consent && <span id="consent-error" className="block text-sm text-red-800">{errorText('consent', errors.consent)}</span>}
          </span>
        </label>

        <button type="submit" className="w-full rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800">
          {t.submit}
        </button>
      </form>
    </section>
  )
}
