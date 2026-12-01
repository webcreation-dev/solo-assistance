import { Logo } from './Brand'

const LOGOS = Array.from({ length: 8 })

export default function Partners() {
  return (
    <section className="partners">
      <h2 className="title title--center">
        Nos <strong>partenaires</strong>
      </h2>
      <div className="partners__marquee">
        <div className="partners__track">
          {[...LOGOS, ...LOGOS].map((_, i) => (
            <div key={i} className="partners__logo">
              <Logo variant="gray" compact tagline={false} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
