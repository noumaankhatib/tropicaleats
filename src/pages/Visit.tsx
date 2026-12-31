import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Minus, Plus, Users } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'

import { Button, Container, Eyebrow, Input, Notice, Select } from '../components/ui'
import { img, visit as copy } from '../content'
import { post } from '../lib/api'
import { cx } from '../lib/cx'
import { useTitle } from '../lib/title'

type Counts = Record<'adults' | 'kids' | 'small', number>
type Booking = { name: string; email: string; phone: string; date: string; slot: string }

const MAX_GUESTS = 20
const pad = (n: number) => String(n).padStart(2, '0')
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const addDays = (n: number) => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + n)
  return d
}
const prettyDate = (value: string) => new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })
const blank = (): Booking => ({ name: '', email: '', phone: '', date: '', slot: copy.form.slots[0].id })
const blankCounts = (): Counts => ({ adults: 2, kids: 0, small: 0 })

// Month calendar. Days before the 3-day notice are disabled.
function Calendar({ value, onChange, error }: { value: string; onChange: (d: string) => void; error?: string }) {
  const minDate = iso(addDays(3))
  const today = addDays(0)
  const [view, setView] = useState(() => ({ y: today.getFullYear(), m: today.getMonth() }))

  const first = new Date(view.y, view.m, 1)
  const offset = (first.getDay() + 6) % 7 // Monday first
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate()
  const cells: (string | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => iso(new Date(view.y, view.m, i + 1))),
  ]
  const atStart = view.y < today.getFullYear() || (view.y === today.getFullYear() && view.m <= today.getMonth())
  const shift = (delta: number) => {
    const d = new Date(view.y, view.m + delta, 1)
    setView({ y: d.getFullYear(), m: d.getMonth() })
  }
  const monthLabel = first.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
  const c = copy.form.calendar

  return (
    <div>
      <p className="text-[13px] font-semibold text-wine">{copy.form.date}</p>
      <div className={cx('mt-1.5 rounded-field border-[1.5px] bg-paper p-3 sm:p-4', error ? 'border-danger' : 'border-line-strong')}>
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            aria-label={c.prev}
            disabled={atStart}
            onClick={() => shift(-1)}
            className="grid size-10 place-items-center rounded-full text-wine transition-colors hover:bg-cream-2 disabled:opacity-30"
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <p aria-live="polite" className="font-serif text-[20px] leading-none text-wine">
            {monthLabel}
          </p>
          <button
            type="button"
            aria-label={c.next}
            onClick={() => shift(1)}
            className="grid size-10 place-items-center rounded-full text-wine transition-colors hover:bg-cream-2"
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
        <div className="mt-2 grid grid-cols-7 text-center text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
          {c.weekdays.map((w) => (
            <span key={w} className="py-1">
              {w}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((d, i) => {
            if (!d) return <span key={`blank-${i}`} aria-hidden />
            const dayNum = Number(d.slice(8))
            const disabled = d < minDate
            const selected = value === d
            return (
              <button
                key={d}
                type="button"
                disabled={disabled}
                aria-pressed={selected}
                aria-label={prettyDate(d)}
                onClick={() => onChange(d)}
                className={cx(
                  'h-10 rounded-control text-[14px] font-medium tabular-nums transition-colors',
                  selected ? 'bg-wine font-semibold text-on-dark' : disabled ? 'cursor-not-allowed text-muted/45' : 'bg-[#dde8d3] text-success hover:bg-[#cfe0c1]',
                )}
              >
                {dayNum}
              </button>
            )
          })}
        </div>
      </div>
      <p className="mt-1.5 text-[13px] text-muted">{c.hint}</p>
      {value && (
        <p className="mt-2 text-[14px] font-semibold text-wine" aria-live="polite">
          {c.selected(prettyDate(value))}
        </p>
      )}
      {error ? <p className="mt-1 text-[13px] font-medium text-danger">{error}</p> : null}
    </div>
  )
}

function GuestCounter({ label, hint, value, onChange, canAdd }: { label: string; hint: string; value: number; onChange: (n: number) => void; canAdd: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div>
        <p className="text-[15px] font-semibold text-wine">{label}</p>
        <p className="text-[13px] text-muted">{hint}</p>
      </div>
      <div role="group" aria-label={label} className="inline-flex h-10 shrink-0 items-center rounded-full border-[1.5px] border-line-strong bg-paper">
        <button
          type="button"
          aria-label={`Remove one: ${label}`}
          disabled={value <= 0}
          onClick={() => onChange(value - 1)}
          className="grid aspect-square h-10 place-items-center rounded-full text-wine transition-colors hov:bg-cream-2 disabled:opacity-35"
        >
          <Minus className="size-4" aria-hidden />
        </button>
        <output aria-live="polite" className="w-8 text-center text-[15px] font-semibold tabular-nums text-wine">
          {value}
        </output>
        <button
          type="button"
          aria-label={`Add one: ${label}`}
          disabled={!canAdd}
          onClick={() => onChange(value + 1)}
          className="grid aspect-square h-10 place-items-center rounded-full text-wine transition-colors hov:bg-cream-2 disabled:opacity-35"
        >
          <Plus className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  )
}

export function Visit() {
  useTitle('Farm visit')
  const [form, setForm] = useState<Booking>(blank)
  const [counts, setCounts] = useState<Counts>(blankCounts)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [sending, setSending] = useState(false)
  const [reference, setReference] = useState('')
  const errorRef = useRef<HTMLDivElement>(null)

  const total = counts.adults + counts.kids + counts.small

  const field = (k: Exclude<keyof Booking, 'date'>) => ({
    value: form[k],
    error: errors[k],
    onChange: (e: { target: { value: string } }) => {
      setForm((f) => ({ ...f, [k]: e.target.value }))
      if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest)
    },
  })

  const pickDate = (d: string) => {
    setForm((f) => ({ ...f, date: d }))
    if (errors.date) setErrors(({ date: _drop, ...rest }) => rest)
  }

  const setCount = (k: keyof Counts, n: number) => {
    setCounts((c) => ({ ...c, [k]: n }))
    if (errors.guests) setErrors(({ guests: _drop, ...rest }) => rest)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setSending(true)
    setFormError('')
    const r = await post<{ reference: string }>('/api/visit', { ...form, guests: total })
    setSending(false)
    if (!r.ok) {
      flushSync(() => {
        setErrors(r.fields ?? {})
        setFormError(r.error)
      })
      const first = document.querySelector<HTMLElement>('main [aria-invalid="true"]')
      ;(first ?? errorRef.current)?.focus()
      return
    }
    setReference(r.data.reference)
  }

  const v = copy.form.visitors

  return (
    <>
      <Container className="pt-12 md:pt-16">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <h1 className="mt-4 w-full text-balance font-serif text-[34px] leading-[1.05] text-wine sm:text-[44px] md:text-[58px]">{copy.title}</h1>
        <p className="mt-5 w-full text-[17px] leading-relaxed text-muted">{copy.intro}</p>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="overflow-hidden rounded-card border border-line bg-cream lg:self-start">
            <img src={img(copy.photo.src)} alt={copy.photo.alt} className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]" />
          </div>

          <section aria-labelledby="book-h" className="rounded-card border-[1.5px] border-line bg-cream p-5 sm:p-8">
            <h2 id="book-h" className="font-serif text-[28px] leading-tight text-wine md:text-[36px]">
              {copy.form.title}
            </h2>
            {reference ? (
              <div aria-live="polite" className="mt-6">
                <div className="flex flex-col items-center text-center">
                  <span aria-hidden className="grid size-20 place-items-center rounded-full bg-[#dde8d3] text-success ring-8 ring-[#dde8d3]/40">
                    <Check className="size-9" strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-5 font-serif text-[28px] leading-tight text-wine md:text-[34px]">{copy.form.successTitle}</h3>
                  <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted">{copy.form.successIntro(form.name)}</p>
                  <p className="mt-5 inline-flex items-center gap-3 rounded-full border-[1.5px] border-dashed border-line-strong bg-paper px-5 py-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">{copy.form.refLabel}</span>
                    <span className="font-serif text-[22px] leading-none text-wine">{reference}</span>
                  </p>
                </div>

                <dl className="mt-7 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
                  {form.date && (
                    <div className="flex items-start gap-3 bg-paper px-4 py-4">
                      <CalendarDays className="mt-0.5 size-4 shrink-0 text-flame-text" aria-hidden />
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{copy.form.details.date}</dt>
                        <dd className="mt-1 text-[14px] font-semibold leading-snug text-wine">{prettyDate(form.date)}</dd>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-3 bg-paper px-4 py-4">
                    <Clock className="mt-0.5 size-4 shrink-0 text-flame-text" aria-hidden />
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{copy.form.details.slot}</dt>
                      <dd className="mt-1 text-[14px] font-semibold leading-snug text-wine">{copy.form.slots.find((s) => s.id === form.slot)?.label ?? form.slot}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-paper px-4 py-4">
                    <Users className="mt-0.5 size-4 shrink-0 text-flame-text" aria-hidden />
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{copy.form.details.guests}</dt>
                      <dd className="mt-1 text-[14px] font-semibold leading-snug text-wine">{copy.form.guestsCount(total)}</dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 rounded-card border border-line bg-paper px-5 py-5">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-flame-text">{copy.form.nextTitle}</p>
                  <ol className="mt-4 grid gap-3">
                    {copy.form.next.map((step, i) => (
                      <li key={step} className="flex items-start gap-3 text-[14px] leading-relaxed text-ink">
                        <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-wine font-serif text-[13px] leading-none text-on-dark">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-6">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setReference('')
                      setForm(blank())
                      setCounts(blankCounts())
                    }}
                  >
                    {copy.form.another}
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{copy.form.intro}</p>
                <form onSubmit={submit} noValidate className="mt-6 grid gap-4">
                  <div ref={errorRef} tabIndex={-1} className="outline-none">
                    {formError && <Notice tone="error">{formError}</Notice>}
                  </div>
                  <Calendar value={form.date} onChange={pickDate} error={errors.date} />
                  <Select label={copy.form.slot} {...field('slot')}>
                    {copy.form.slots.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </Select>
                  <fieldset>
                    <legend className="text-[13px] font-semibold text-wine">{v.legend}</legend>
                    <div className="mt-1.5 divide-y divide-line rounded-field border-[1.5px] border-line-strong bg-paper px-4">
                      {v.rows.map((r) => (
                        <GuestCounter
                          key={r.id}
                          label={r.label}
                          hint={r.hint}
                          value={counts[r.id]}
                          onChange={(n) => setCount(r.id, n)}
                          canAdd={total < MAX_GUESTS}
                        />
                      ))}
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-4 rounded-field bg-cream-2 px-4 py-3.5">
                      <div>
                        <p className="text-[15px] font-semibold text-wine">{v.total}</p>
                        <p className="text-[13px] text-muted">{v.free}</p>
                      </div>
                      <output aria-live="polite" className="font-serif text-[28px] leading-none text-wine">
                        {total}
                      </output>
                    </div>
                    {errors.guests ? <p className="mt-1 text-[13px] font-medium text-danger">{errors.guests}</p> : null}
                  </fieldset>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input label={copy.form.name} autoComplete="name" {...field('name')} />
                    <Input label={copy.form.phone} type="tel" autoComplete="tel" inputMode="tel" {...field('phone')} />
                  </div>
                  <Input label={copy.form.email} type="email" autoComplete="email" {...field('email')} />
                  <div className="mt-2">
                    <Button type="submit" loading={sending} className="w-full">
                      {sending ? copy.form.sending : copy.form.submit}
                    </Button>
                  </div>
                </form>
              </>
            )}
          </section>
        </div>

      </Container>

      <section aria-labelledby="faq-h" className="mt-8 bg-cream py-14 md:mt-10 md:py-20">
        <Container className="max-w-[1100px]">
          <h2 id="faq-h" className="text-center font-serif text-[28px] leading-tight text-wine md:text-[42px]">
            {copy.faqTitle}
          </h2>
          <div className="mt-8 border-t border-line-strong md:mt-10">
            {copy.faq.map((item) => (
              <details key={item.q} className="group border-b border-line-strong">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[16px] font-semibold text-wine [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown aria-hidden className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="max-w-3xl pb-5 text-[15px] leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
