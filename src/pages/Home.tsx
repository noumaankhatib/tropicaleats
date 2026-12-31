import { ArrowRight, Star } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router'

import { JarTile } from '../components/Cards'
import { HeroCarousel } from '../components/HeroCarousel'
import { Button, Container, Eyebrow, SectionHeading, Sprig } from '../components/ui'
import { categories, home, img, products } from '../content'
import { useTitle } from '../lib/title'

const rise = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } }

export function Home() {
  useTitle()
  const next = useRef<HTMLDivElement>(null)
  return (
    <>
      <HeroCarousel onScroll={() => next.current?.scrollIntoView({ behavior: 'smooth' })} />

      <div ref={next} className="scroll-mt-0 bg-maroon text-on-dark">
        <Container className="grid gap-10 py-24 md:grid-cols-[auto_1fr] md:gap-20 md:py-32">
          <motion.div {...rise}>
            <Eyebrow dark>{home.statement.eyebrow}</Eyebrow>
            <Sprig className="mt-8 hidden h-20 text-flame md:block" />
          </motion.div>
          <motion.div {...rise}>
            <p className="text-balance font-serif text-[34px] leading-[1.12] md:text-[56px]">
              {home.statement.lead} <em className="text-flame-light">{home.statement.accent}</em>
            </p>
            <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-on-dark-muted">{home.statement.body}</p>
          </motion.div>
        </Container>
      </div>

      <section className="bg-cream-2 pb-10 pt-24 md:pb-14 md:pt-32">
        <Container>
          <SectionHeading eyebrow={home.categories.eyebrow} title={home.categories.title} align="center" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => {
              const p = products.find((x) => x.image === c.image)
              const body = (
                <>
                  <div className="relative">
                    {p ? (
                      <JarTile product={p} className="aspect-[4/5] rounded-[999px_999px_22px_22px] [&_.jar]:group-hover:-translate-y-3 [&_.jar]:group-hover:rotate-[4deg]" />
                    ) : (
                      <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[999px_999px_22px_22px] [container-type:size]" style={{ background: c.tint }}>
                        <span aria-hidden className="absolute inset-x-[12%] bottom-[-30%] aspect-square rounded-full bg-white/25" />
                        <img src={img(c.image)} alt="" loading="lazy" className="relative h-auto max-h-[72cqh] w-auto max-w-[78cqw] object-contain drop-shadow-[0_24px_24px_rgb(40_8_14/0.28)] transition-transform duration-500 ease-out group-hover:-translate-y-3 group-hover:rotate-[3deg]" />
                      </div>
                    )}
                    {c.soon && (
                      <span className="absolute right-4 top-5 inline-flex items-center gap-1.5 rounded-full bg-wine px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-on-dark shadow-pill ring-2 ring-paper/70">
                        <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-flame-light" />
                        Coming soon
                      </span>
                    )}
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-[30px] text-wine">{c.title}</h3>
                      <p className="text-muted">{c.blurb}</p>
                    </div>
                    {!c.soon && (
                      <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full border-[1.5px] border-wine text-wine transition-colors group-hover:bg-wine group-hover:text-on-dark">
                        <ArrowRight className="size-5" />
                      </span>
                    )}
                  </div>
                </>
              )
              return (
                <motion.div key={c.id} {...rise}>
                  {c.soon ? (
                    <div className="block cursor-default select-none rounded-card">{body}</div>
                  ) : (
                    <Link to={p ? `/shop?c=${c.id}` : '/shop'} className="group block rounded-card">
                      {body}
                    </Link>
                  )}
                </motion.div>
              )
            })}
          </div>
          <div className="mt-12 flex justify-center">
            <Button to="/shop" variant="outline">
              See all products <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </Container>
      </section>

      <section className="on-dark bg-maroon-deep text-on-dark">
        <div className="grid md:grid-cols-2">
          <img src={img('farm-mango-sunset')} alt="Mango trees full of fruit on stone terraces by a farmhouse above the sea at sunset" loading="lazy" className="h-[420px] w-full object-cover md:h-full md:min-h-[640px]" />
          <div className="flex flex-col justify-center px-4 py-20 md:px-16 lg:px-24">
            <SectionHeading eyebrow={home.story.eyebrow} title={home.story.title} dark>
              <p>
                {home.story.body.split(home.story.highlight).flatMap((part, i, arr) =>
                  i < arr.length - 1
                    ? [part, <strong key={i} className="font-semibold text-flame-light">{home.story.highlight}</strong>]
                    : [part],
                )}
              </p>
            </SectionHeading>
            <div className="mt-10">
              <Button to="/our-story" variant="ghost">
                {home.story.cta} <ArrowRight className="size-4" aria-hidden />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream-2 py-24 md:py-32">
        <Container>
          <SectionHeading eyebrow={home.reviews.eyebrow} title={home.reviews.title} align="center">
            <p>{home.reviews.intro}</p>
          </SectionHeading>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {home.reviews.items.map((r) => (
              <motion.figure key={r.name} {...rise} className="flex h-full flex-col rounded-card bg-paper p-7 shadow-card">
                <span className="flex items-center gap-1 text-flame-ink" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }, (_, i) => (
                    <Star key={i} className="size-4 fill-current" aria-hidden />
                  ))}
                </span>
                <blockquote className="mt-4 flex-1 text-[16px] leading-relaxed text-ink">“{r.text}”</blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <p className="font-serif text-[22px] text-wine">{r.name}</p>
                  <p className="text-[14px] text-muted">{r.place}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="grid grid-cols-1 gap-8 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {home.promises.map((p) => (
            <div key={p.title} className="flex gap-4">
              <Sprig className="h-8 w-8 shrink-0 text-flame-ink" />
              <div>
                <h3 className="font-serif text-[21px] text-wine">{p.title}</h3>
                <p className="mt-1 text-[15px] text-muted">{p.body}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>
    </>
  )
}
