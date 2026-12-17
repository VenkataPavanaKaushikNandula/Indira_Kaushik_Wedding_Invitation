import { useMemo, useRef, useState, type FormEvent } from 'react'
import { wedding } from '../config/wedding'
import { downloadIcs, has, hasReception, pageUrl, receptionEvent, weddingEvent } from '../lib/helpers'
import { useLang } from '../lib/i18n'
import {
  forgetSubmission,
  newSubmissionId,
  previousSubmission,
  rememberSubmission,
  submitRsvp,
  type Attendance,
  type Remembered,
} from '../lib/rsvp'
import { Divider, Icon, Kolam } from './Ornaments'

const OPTIONS: { value: Attendance; en: string; te: string }[] = [
  { value: 'Attending', en: 'Yes, we will attend', te: 'తప్పకుండా వస్తాము' },
  { value: 'Not attending', en: 'Sorry, we cannot attend', te: 'రాలేకపోతున్నాము' },
  { value: 'Not sure', en: 'Not sure yet', te: 'ఇంకా తెలియదు' },
]

type Errors = Partial<
  Record<'guestName' | 'attendance' | 'numberAttending' | 'receptionAttendance' | 'receptionNumberAttending' | 'phone', string>
>

/** − [n] + for the number of guests */
function Stepper({ id, value, max, label, onChange }: { id: string; value: number; max: number; label: string; onChange: (n: number) => void }) {
  return (
    <div className="stepper" role="group" aria-labelledby={`${id}-label`}>
      <button type="button" aria-label="Fewer guests" onClick={() => onChange(Math.max(1, value - 1))} disabled={value <= 1}>
        −
      </button>
      <input
        id={id}
        className="input stepper-input"
        type="number"
        inputMode="numeric"
        min={1}
        max={max}
        value={value}
        onChange={(e) => onChange(Math.max(0, Math.min(max, Number(e.target.value) || 0)))}
        aria-label={label}
      />
      <button type="button" aria-label="More guests" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max}>
        +
      </button>
    </div>
  )
}

/** Thank-you text when the guest answered for both the wedding and the reception */
function BothEventsThanks({ c }: { c: Remembered }) {
  const { t, isTe } = useLang()
  const rx = wedding.reception
  const wed = c.attendance === 'Attending'
  const rec = c.receptionAttendance === 'Attending'
  const parts = [
    wed && { en: `the ${wedding.ceremony.eventName}${c.count > 1 ? ` (${c.count})` : ''}`, te: `${wedding.ceremony.eventNameTelugu}${c.count > 1 ? ` (${c.count} మంది)` : ''}` },
    rec && {
      en: `the ${rx.eventName}${(c.receptionCount || 0) > 1 ? ` (${c.receptionCount})` : ''}`,
      te: `${rx.eventNameTelugu}${(c.receptionCount || 0) > 1 ? ` (${c.receptionCount} మంది)` : ''}`,
    },
  ].filter(Boolean) as { en: string; te: string }[]

  const events = [wed && weddingEvent(), rec && receptionEvent()].filter(Boolean) as ReturnType<typeof weddingEvent>[]

  if (parts.length) {
    return (
      <>
        <p>
          {isTe
            ? `${parts.map((p) => p.te).join(' మరియు ')} కి మీరు వస్తున్నందుకు చాలా సంతోషం. మీ ఆశీస్సుల కోసం ఎదురుచూస్తున్నాము.`
            : `We are delighted you will join us for ${parts.map((p) => p.en).join(' and ')}. We look forward to receiving your blessings.`}
        </p>
        <button type="button" className="pill solid success-cal" onClick={() => downloadIcs(pageUrl(), events)}>
          {t('Add my events to calendar', 'నా క్యాలెండర్‌లో జోడించండి')}
        </button>
      </>
    )
  }
  if (c.attendance === 'Not sure' || c.receptionAttendance === 'Not sure') {
    return <p>{t('Thank you for letting us know. You can update your response anytime from this page.', 'తెలియజేసినందుకు ధన్యవాదాలు. ఈ పేజీ నుండి ఎప్పుడైనా మీ సమాధానం మార్చవచ్చు.')}</p>
  }
  return <p>{t('We will miss you, and we are grateful for your blessings from afar.', 'మిమ్మల్ని మిస్ అవుతాము. దూరం నుండైనా మీ ఆశీస్సులు మాకు చాలు.')}</p>
}

export function Rsvp() {
  const r = wedding.rsvp
  const { t, isTe } = useLang()
  const startedAt = useRef(Date.now())
  const submissionId = useRef(newSubmissionId())
  const [prev, setPrev] = useState(previousSubmission)
  const guestKey = useRef(prev?.guestKey || newSubmissionId())

  const [guestName, setGuestName] = useState('')
  const [familyName, setFamilyName] = useState('')
  const [phone, setPhone] = useState('')
  const [attendance, setAttendance] = useState<Attendance | ''>('')
  const [numberAttending, setNumberAttending] = useState(1)
  const [receptionAttendance, setReceptionAttendance] = useState<Attendance | ''>('')
  const [receptionCount, setReceptionCount] = useState(1)
  const [guestNames, setGuestNames] = useState('')
  const [dietary, setDietary] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('') // honeypot

  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [result, setResult] = useState<Remembered | null>(null)

  const closed = useMemo(() => {
    if (!has(r.deadlineISO)) return false
    const end = new Date(`${r.deadlineISO}T23:59:59`)
    return !Number.isNaN(end.getTime()) && Date.now() > end.getTime()
  }, [r.deadlineISO])

  if (!r.enabled) return null

  const withReception = hasReception()
  const rx = wedding.reception
  const attending = attendance === 'Attending'
  const rxAttending = withReception && receptionAttendance === 'Attending'
  const anyAttending = attending || rxAttending
  const connected = has(r.endpoint)

  const validate = (): Errors => {
    const e: Errors = {}
    if (guestName.trim().length < 2) e.guestName = t('Please enter your name', 'దయచేసి మీ పేరు తెలపండి')
    if (!attendance) e.attendance = t('Please choose one option', 'దయచేసి ఒకటి ఎంచుకోండి')
    if (attending && (numberAttending < 1 || numberAttending > r.maxGuests))
      e.numberAttending = t(`Please enter between 1 and ${r.maxGuests}`, `1 నుండి ${r.maxGuests} లోపు సంఖ్య ఇవ్వండి`)
    if (withReception && !receptionAttendance) e.receptionAttendance = t('Please choose one option', 'దయచేసి ఒకటి ఎంచుకోండి')
    if (rxAttending && (receptionCount < 1 || receptionCount > r.maxGuests))
      e.receptionNumberAttending = t(`Please enter between 1 and ${r.maxGuests}`, `1 నుండి ${r.maxGuests} లోపు సంఖ్య ఇవ్వండి`)
    if (phone.trim() && !/^[+\d][\d\s()-]{6,19}$/.test(phone.trim())) e.phone = t('Please check the phone number', 'దయచేసి ఫోన్ నంబర్ సరిచూడండి')
    return e
  }

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (status === 'sending') return // blocks double taps
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0]
      document.getElementById(`rsvp-${first}`)?.focus()
      return
    }
    setStatus('sending')
    setErrorMsg('')
    const count = attending ? numberAttending : 0
    const rxCount = rxAttending ? receptionCount : 0
    const rxStatus = withReception ? (receptionAttendance as Attendance) : undefined
    // a readable summary of both answers (also kept by older versions of the RSVP sheet)
    const eventSummary = withReception
      ? `${wedding.ceremony.eventName}: ${attendance}${count ? ` (${count})` : ''} · ${rx.eventName}: ${receptionAttendance}${rxCount ? ` (${rxCount})` : ''}`
      : wedding.ceremony.eventName
    const res = await submitRsvp({
      submissionId: submissionId.current,
      guestKey: guestKey.current,
      guestName: guestName.trim(),
      familyName: familyName.trim(),
      phone: phone.trim(),
      attendance: attendance as Attendance,
      numberAttending: count,
      receptionAttendance: rxStatus,
      receptionNumberAttending: rxCount,
      guestNames: anyAttending ? guestNames.trim() : '',
      dietary: anyAttending ? dietary.trim() : '',
      message: message.trim(),
      event: eventSummary,
      website,
      elapsedMs: Date.now() - startedAt.current,
      page: window.location.href,
    })
    if (res.ok) {
      const summary: Remembered = {
        name: guestName.trim(),
        attendance: attendance as Attendance,
        count,
        receptionAttendance: rxStatus,
        receptionCount: rxCount,
        guestKey: guestKey.current,
        familyName: familyName.trim(),
        phone: phone.trim(),
        guestNames: guestNames.trim(),
        dietary: dietary.trim(),
        message: message.trim(),
      }
      rememberSubmission(summary)
      setResult(summary)
      setStatus('done')
    } else {
      // Same submissionId is kept, so retrying never creates a duplicate row.
      setErrorMsg(res.error)
      setStatus('error')
    }
  }

  /** sameGuest = change my answer (replaces my row); otherwise RSVP for someone else */
  const startOver = (sameGuest: boolean) => {
    const last = result || prev
    if (sameGuest && last) {
      setGuestName(last.name)
      setAttendance(last.attendance)
      if (last.count > 0) setNumberAttending(last.count)
      if (last.receptionAttendance) setReceptionAttendance(last.receptionAttendance)
      if (last.receptionCount && last.receptionCount > 0) setReceptionCount(last.receptionCount)
      setFamilyName(last.familyName || '')
      setPhone(last.phone || '')
      setGuestNames(last.guestNames || '')
      setDietary(last.dietary || '')
      setMessage(last.message || '')
    } else {
      forgetSubmission()
      guestKey.current = newSubmissionId()
      setGuestName('')
      setFamilyName('')
      setPhone('')
      setAttendance('')
      setNumberAttending(1)
      setReceptionAttendance('')
      setReceptionCount(1)
      setGuestNames('')
      setDietary('')
      setMessage('')
    }
    setPrev(null)
    setResult(null)
    setStatus('idle')
    setErrors({})
    submissionId.current = newSubmissionId()
    startedAt.current = Date.now()
  }

  const confirmation = result || (status === 'idle' && prev ? prev : null)

  return (
    <section className="section rsvp" aria-labelledby="rsvp-heading" id="rsvp">
      <header className="section-title">
        <h2 id="rsvp-heading">{t('Kindly RSVP', 'మీ రాకను తెలియజేయండి')}</h2>
        <p className="eyebrow">
          {t(wedding.ceremony.eventName, wedding.ceremony.eventNameTelugu)}
          {withReception && <> · {t(rx.eventName, rx.eventNameTelugu)}</>}
        </p>
        <Divider className="divider" />
      </header>

      {has(r.deadlineDisplay) && !closed && (
        <p className="rsvp-deadline">
          {t('Kindly respond by', 'దయచేసి ఈ తేదీలోగా తెలియజేయండి:')} <strong>{r.deadlineDisplay}</strong>
        </p>
      )}

      {confirmation ? (
        <div className="rsvp-success" role="status" aria-live="polite">
          <Kolam className="success-kolam" />
          <h3>{t(`Thank you, ${confirmation.name}!`, `ధన్యవాదములు, ${confirmation.name}!`)}</h3>
          {withReception && confirmation.receptionAttendance ? (
            <BothEventsThanks c={confirmation} />
          ) : (
            <>
            {confirmation.attendance === 'Attending' && (
              <p>
                {isTe
                  ? `మీరు వస్తున్నందుకు చాలా సంతోషం${confirmation.count > 1 ? ` (మొత్తం ${confirmation.count} మంది)` : ''}. ${wedding.ceremony.dateDisplayTelugu || 'వివాహ దినాన'} మీ ఆశీస్సుల కోసం ఎదురుచూస్తున్నాము.`
                  : `We are delighted you will join us${confirmation.count > 1 ? ` — a party of ${confirmation.count}` : ''}. We look forward to receiving your blessings on ${wedding.ceremony.dateDisplay || 'the wedding day'}.`}
              </p>
            )}
            {confirmation.attendance === 'Not attending' && (
              <p>{t('We will miss you, and we are grateful for your blessings from afar.', 'మిమ్మల్ని మిస్ అవుతాము. దూరం నుండైనా మీ ఆశీస్సులు మాకు చాలు.')}</p>
            )}
            {confirmation.attendance === 'Not sure' && (
              <p>{t('Thank you for letting us know. You can update your response anytime from this page.', 'తెలియజేసినందుకు ధన్యవాదాలు. ఈ పేజీ నుండి ఎప్పుడైనా మీ సమాధానం మార్చవచ్చు.')}</p>
            )}
            </>
          )}
          <div className="success-links">
            <button type="button" className="link-btn" onClick={() => startOver(true)}>
              {t('Change my response', 'నా సమాధానం మార్చండి')}
            </button>
            <button type="button" className="link-btn" onClick={() => startOver(false)}>
              {t('RSVP for another guest', 'మరొకరి తరఫున తెలియజేయండి')}
            </button>
          </div>
        </div>
      ) : closed ? (
        <p className="rsvp-closed">
          {t('RSVPs are now closed. For any changes please contact the family directly.', 'గడువు ముగిసింది. మార్పుల కోసం దయచేసి కుటుంబాన్ని నేరుగా సంప్రదించండి.')}
        </p>
      ) : (
        <form className="rsvp-form" onSubmit={onSubmit} noValidate>
          {!connected && (
            <p className="rsvp-notice" role="note">
              {t('Online RSVP will open soon.', 'ఆన్‌లైన్ RSVP త్వరలో అందుబాటులోకి వస్తుంది.')}
            </p>
          )}

          <fieldset className="field">
            <legend className="field-label">
              {t('Will you attend the wedding?', 'వివాహానికి వస్తున్నారా?')} <span className="req">*</span>
            </legend>
            {has(wedding.ceremony.eventHours) && (
              <p className="field-hint">{t(wedding.ceremony.eventHours, wedding.ceremony.eventHoursTelugu)}</p>
            )}
            <div className="choice-group" id="rsvp-attendance" tabIndex={-1}>
              {OPTIONS.map((o) => (
                <label key={o.value} className={`choice ${attendance === o.value ? 'is-checked' : ''}`}>
                  <input
                    type="radio"
                    name="attendance"
                    value={o.value}
                    checked={attendance === o.value}
                    onChange={() => setAttendance(o.value)}
                  />
                  <span className="choice-dot" aria-hidden="true" />
                  <span className="choice-text">{t(o.en, o.te)}</span>
                </label>
              ))}
            </div>
            {errors.attendance && <p className="field-error">{errors.attendance}</p>}
            {attending && (
              <div className="field nested">
                <span className="field-label" id="rsvp-numberAttending-label">
                  {t('Number of people attending (including you)', 'ఎంత మంది వస్తున్నారు (మీతో కలిపి)')} <span className="req">*</span>
                </span>
                <Stepper
                  id="rsvp-numberAttending"
                  value={numberAttending}
                  max={r.maxGuests}
                  label="Number of people attending the wedding"
                  onChange={setNumberAttending}
                />
                {errors.numberAttending && <p className="field-error">{errors.numberAttending}</p>}
              </div>
            )}
          </fieldset>

          {withReception && (
            <fieldset className="field">
              <legend className="field-label">
                {t('Will you attend the reception?', 'రిసెప్షన్‌కు వస్తున్నారా?')} <span className="req">*</span>
              </legend>
              <p className="field-hint">
                {t(rx.dateDisplay, rx.dateDisplayTelugu)} · {t(rx.timeDisplay, rx.timeDisplayTelugu)} · {t(rx.venueName, rx.venueNameTelugu)}
              </p>
              <div className="choice-group" id="rsvp-receptionAttendance" tabIndex={-1}>
                {OPTIONS.map((o) => (
                  <label key={o.value} className={`choice ${receptionAttendance === o.value ? 'is-checked' : ''}`}>
                    <input
                      type="radio"
                      name="receptionAttendance"
                      value={o.value}
                      checked={receptionAttendance === o.value}
                      onChange={() => setReceptionAttendance(o.value)}
                    />
                    <span className="choice-dot" aria-hidden="true" />
                    <span className="choice-text">{t(o.en, o.te)}</span>
                  </label>
                ))}
              </div>
              {errors.receptionAttendance && <p className="field-error">{errors.receptionAttendance}</p>}
              {rxAttending && (
                <div className="field nested">
                  <span className="field-label" id="rsvp-receptionNumberAttending-label">
                    {t('Number of people attending the reception', 'రిసెప్షన్‌కు ఎంత మంది వస్తున్నారు')} <span className="req">*</span>
                  </span>
                  <Stepper
                    id="rsvp-receptionNumberAttending"
                    value={receptionCount}
                    max={r.maxGuests}
                    label="Number of people attending the reception"
                    onChange={setReceptionCount}
                  />
                  {errors.receptionNumberAttending && <p className="field-error">{errors.receptionNumberAttending}</p>}
                </div>
              )}
            </fieldset>
          )}

          <div className="field">
            <label className="field-label" htmlFor="rsvp-guestName">
              {t('Your full name', 'మీ పూర్తి పేరు')} <span className="req">*</span>
            </label>
            <input
              id="rsvp-guestName"
              className="input"
              autoComplete="name"
              maxLength={100}
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              aria-invalid={!!errors.guestName}
              aria-describedby={errors.guestName ? 'err-name' : undefined}
            />
            {errors.guestName && (
              <p className="field-error" id="err-name">
                {errors.guestName}
              </p>
            )}
          </div>

          <div className="field-row">
            <div className="field">
              <label className="field-label" htmlFor="rsvp-familyName">
                {t('Family / group', 'కుటుంబం / బృందం')} <span className="opt">{t('optional', 'ఐచ్ఛికం')}</span>
              </label>
              <input
                id="rsvp-familyName"
                className="input"
                maxLength={100}
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="rsvp-phone">
                {t('Phone', 'ఫోన్ నంబర్')} <span className="opt">{t('optional', 'ఐచ్ఛికం')}</span>
              </label>
              <input
                id="rsvp-phone"
                className="input"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={20}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={!!errors.phone}
              />
              {errors.phone && <p className="field-error">{errors.phone}</p>}
              <p className="field-hint">
                {t(
                  'With your phone number you can change your answer later, from any device.',
                  'ఫోన్ నంబర్ ఇస్తే, తర్వాత ఏ ఫోన్ నుండైనా మీ సమాధానం మార్చుకోవచ్చు.',
                )}
              </p>
            </div>
          </div>

          {anyAttending && (
            <>
              {(numberAttending > 1 || (rxAttending && receptionCount > 1)) && (
                <div className="field">
                  <label className="field-label" htmlFor="rsvp-guestNames">
                    {t('Names of accompanying guests', 'మీతో వచ్చేవారి పేర్లు')} <span className="opt">{t('optional', 'ఐచ్ఛికం')}</span>
                  </label>
                  <textarea
                    id="rsvp-guestNames"
                    className="input"
                    rows={2}
                    maxLength={500}
                    value={guestNames}
                    onChange={(e) => setGuestNames(e.target.value)}
                  />
                </div>
              )}

              {r.askDietary && (
                <div className="field">
                  <label className="field-label" htmlFor="rsvp-dietary">
                    {t('Dietary requirements', 'ఆహార నియమాలు / అలర్జీలు')} <span className="opt">{t('optional', 'ఐచ్ఛికం')}</span>
                  </label>
                  <input
                    id="rsvp-dietary"
                    className="input"
                    maxLength={200}
                    placeholder={t('e.g. no onion/garlic, nut allergy', 'ఉదా: ఉల్లి/వెల్లుల్లి లేకుండా')}
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                  />
                </div>
              )}
            </>
          )}

          <div className="field">
            <label className="field-label" htmlFor="rsvp-message">
              {t('Message or blessings for the couple', 'వధూవరులకు మీ ఆశీస్సులు / సందేశం')} <span className="opt">{t('optional', 'ఐచ్ఛికం')}</span>
            </label>
            <textarea
              id="rsvp-message"
              className="input"
              rows={3}
              maxLength={1000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          {/* Honeypot: hidden from people, bots fill it in */}
          <div className="hp" aria-hidden="true">
            <label>
              Website
              <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>
          </div>

          {status === 'error' && (
            <div className="rsvp-error" role="alert">
              <p>
                {isTe ? (
                  <strong>క్షమించండి, మీ సమాధానం సేవ్ కాలేదు. దయచేసి కొద్దిసేపటి తర్వాత మళ్ళీ ప్రయత్నించండి.</strong>
                ) : (
                  <>
                    <strong>Sorry, we couldn't save your response.</strong> {errorMsg} Please try again in a moment.
                  </>
                )}
              </p>
              {(has(r.whatsappNumber) || has(r.contactPhone)) && (
                <p>
                  {t('Or let us know directly:', 'లేదా నేరుగా తెలియజేయండి:')}{' '}
                  {has(r.whatsappNumber) && (
                    <a href={`https://wa.me/${r.whatsappNumber.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                  )}
                  {has(r.whatsappNumber) && has(r.contactPhone) && ' · '}
                  {has(r.contactPhone) && <a href={`tel:${r.contactPhone.replace(/[^\d+]/g, '')}`}>{r.contactPhone}</a>}
                </p>
              )}
            </div>
          )}

          <button type="submit" className="btn btn-wine btn-block" disabled={status === 'sending' || !connected}>
            {status === 'sending' ? (
              <>
                <span className="spinner" aria-hidden="true" /> {t('Sending…', 'పంపుతున్నాము…')}
              </>
            ) : (
              <>
                {t('Send RSVP', 'పంపండి')}
              </>
            )}
          </button>
        </form>
      )}

      {(has(r.contactName) || has(r.contactPhone) || has(r.whatsappNumber)) && (
        <p className="rsvp-contact">
          {t('Questions?', 'సందేహాలుంటే:')} {has(r.contactName) && <>{t('Contact', 'సంప్రదించండి:')} {r.contactName} </>}
          {has(r.contactPhone) && (
            <a href={`tel:${r.contactPhone.replace(/[^\d+]/g, '')}`}>
              <Icon.Phone /> {r.contactPhone}
            </a>
          )}
          {has(r.whatsappNumber) && (
            <>
              {' '}
              <a href={`https://wa.me/${r.whatsappNumber.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">
                <Icon.Share /> WhatsApp
              </a>
            </>
          )}
        </p>
      )}
    </section>
  )
}
