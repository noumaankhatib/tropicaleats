import { Button, buttonClass, Container, SectionHeading, Sprig } from '../components/ui'
import { brand, gifting, img, partner } from '../content'
import { useTitle } from '../lib/title'

export function Partner() {
  useTitle('Become a Partner')
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <Sprig className="h-16 text-flame-ink" />
      <div className="mt-6 w-full max-w-2xl">
        <SectionHeading as="h1" eyebrow={partner.eyebrow} title={partner.title} align="center">
          <p>{partner.intro}</p>
        </SectionHeading>
      </div>
      <p className="mt-4 max-w-xl text-muted">{partner.body}</p>
      <div className="mt-8">
        <a href={`mailto:${brand.email}`} className={buttonClass()}>
          {partner.cta}
        </a>
      </div>
    </Container>
  )
}

export function Gifting() {
  useTitle('Gifting')
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <Sprig className="h-16 text-flame-ink" />
      <div className="mt-6 w-full max-w-2xl">
        <SectionHeading as="h1" eyebrow={gifting.eyebrow} title={gifting.title} align="center">
          <p>{gifting.intro}</p>
        </SectionHeading>
      </div>
      <p className="mt-4 max-w-xl text-muted">{gifting.body}</p>
      <img
        src={img('gifting-hamper')}
        alt="Tropical Eats gift hamper with a box of Alphonso mangoes, a jar of mango pulp, a jar of mango jam and a gift tag"
        loading="lazy"
        className="mt-10 w-full max-w-4xl rounded-card shadow-card"
      />
      <div className="mt-8">
        <Button to="/shop">{gifting.cta}</Button>
      </div>
    </Container>
  )
}
