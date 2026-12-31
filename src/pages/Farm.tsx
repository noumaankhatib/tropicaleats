import { motion } from 'motion/react'

import { Container, Eyebrow, SectionHeading } from '../components/ui'
import { farm, img } from '../content'
import { useTitle } from '../lib/title'

const rise = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } }

export function Farm() {
  useTitle('Our story')
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-maroon">
        <img src={img('farm-mango-sunset')} alt="" aria-hidden className="absolute inset-0 -z-10 size-full object-cover object-center" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-maroon/85 via-maroon/80 to-maroon/95" />
        <Container className="grid gap-10 pb-14 pt-14 md:gap-12 md:pb-20 md:pt-24 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <SectionHeading as="h1" eyebrow={farm.eyebrow} title={farm.title} dark>
            <p>{farm.intro}</p>
          </SectionHeading>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card bg-line">
            {farm.stats.map((s) => (
              <div key={s.label} className="bg-cream px-4 py-5 sm:px-6 sm:py-6">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-serif text-[28px] leading-none text-flame-text sm:text-[48px]">{s.value}</span>
                  <span className="mt-2 block text-[13px] text-muted sm:text-[14px]">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-16 md:py-32">
        <Container>
          <div className="max-w-3xl">
            <Eyebrow>{farm.timelineEyebrow}</Eyebrow>
            <ol className="relative mt-6 border-l-[1.5px] border-line-strong pl-6 sm:mt-8 md:pl-12">
            {farm.timeline.map((t) => (
              <motion.li key={t.year} {...rise} className="relative pb-10 last:pb-0 md:pb-14">
                <span aria-hidden className="absolute -left-[31px] top-2 size-3.5 rounded-full bg-flame-ink ring-4 ring-cream md:-left-[55px]" />
                <p className="font-serif text-[18px] italic text-flame-text md:text-[20px]">{t.year}</p>
                <h2 className="mt-1 font-serif text-[28px] leading-tight text-wine md:text-[44px]">{t.title}</h2>
                <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-muted md:text-[17px]">{t.body}</p>
              </motion.li>
            ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="on-dark bg-maroon py-16 text-on-dark md:py-32">
        <Container>
          <SectionHeading title={farm.seasonsTitle} dark>
            <p>{farm.seasonsIntro}</p>
          </SectionHeading>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {farm.seasons.map((s) => (
              <li key={s.month} className="rounded-card bg-maroon-deep/50 px-4 py-5 sm:px-6 sm:py-6">
                <p className="font-serif text-[22px] leading-none sm:text-[28px]">{s.month}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-on-dark-muted sm:mt-3 sm:text-[15px]">{s.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 border-t border-on-dark/20 pt-10 md:mt-16 md:pt-12">
            <h3 className="font-serif text-[28px] leading-tight md:text-[40px]">{farm.seasonDatesTitle}</h3>
            <dl className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-3 sm:gap-6">
              {farm.seasonDates.map((d) => (
                <div key={d.when}>
                  <dt className="font-serif text-[21px] italic text-flame-light md:text-[24px]">{d.when}</dt>
                  <dd className="mt-1 text-[15px] text-on-dark-muted md:text-[16px]">{d.what}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 max-w-2xl font-serif text-[22px] leading-snug md:mt-12 md:text-[30px]">{farm.seasonClosing}</p>
          </div>
        </Container>
      </section>

    </>
  )
}
