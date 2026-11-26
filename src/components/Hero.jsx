import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CITIES, CONTACT, HERO_SLIDES } from '../data'
import { Flag } from './Brand'
import Navbar from './Navbar'
import Button from './Button'
import { ArrowLeft, ArrowRight, Mail, Pause, Phone, Play, User } from './Icons'

const DURATION = 6000

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__group">
          <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="topbar__item">
            <Phone size={12} /> Assistance 24h/24 : <strong>{CONTACT.phone}</strong>
          </a>
          <a href={`mailto:${CONTACT.email}`} className="topbar__item">
            <Mail size={12} /> {CONTACT.email}
          </a>
        </div>
        <div className="topbar__group">
          {CITIES.map((c) => (
            <Link key={c.code} to="/contact" className="topbar__item topbar__country">
              <Flag code={c.flag} width={17} height={12} /> {c.name}
            </Link>
          ))}
          <a href="#" className="topbar__item topbar__account" title="Bientôt disponible" onClick={(e) => e.preventDefault()}>
            <User size={13} /> Espace famille
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = HERO_SLIDES.length

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count])

  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => go(1), DURATION)
    return () => clearTimeout(t)
  }, [index, paused, go])

  return (
    <section className="hero">
      {HERO_SLIDES.map((s, i) => (
        <div
          key={s.image}
          className={`hero__bg ${i === index ? 'is-active' : ''}`}
          style={{ backgroundImage: `url(${s.image})`, backgroundPosition: s.position }}
        />
      ))}
      <div className="hero__overlay" />

      <Navbar />

      <div className="container hero__content">
        {HERO_SLIDES.map((s, i) => (
          <div key={i} className={`hero__slide ${i === index ? 'is-active' : ''}`} aria-hidden={i !== index}>
            <h1 className="hero__title">
              {s.title[0]}
              <br />
              {s.title[1]}
              <br />
              {s.title[2]}
              <strong>{s.highlight}</strong>
            </h1>
            <p className="hero__text">{s.text}</p>
            <Button tone="lime" to={s.to}>
              {s.cta}
            </Button>
          </div>
        ))}
      </div>

      <div className="container hero__bar-wrap">
        <div className="hero__bar">
          <div className="hero__present">
            <span>Présents au Togo</span>
            <Flag code="tg" width={17} height={12} />
          </div>
          <div className="hero__controls">
            <div className="hero__progress">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  className={`hero__track ${i === index ? 'is-active' : ''} ${i < index ? 'is-done' : ''}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Diapositive ${i + 1}`}
                >
                  <span
                    key={`${index}-${paused}`}
                    style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                  />
                </button>
              ))}
            </div>
            <button className="hero__ctrl" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Lecture' : 'Pause'}>
              {paused ? <Play size={11} /> : <Pause size={11} />}
            </button>
            <button className="hero__ctrl" onClick={() => go(-1)} aria-label="Précédent">
              <ArrowLeft size={13} />
            </button>
            <button className="hero__ctrl" onClick={() => go(1)} aria-label="Suivant">
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
