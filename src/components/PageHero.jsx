import { Link } from 'react-router-dom'
import Navbar from './Navbar'

/* Bandeau des pages intérieures : image + voile bleu, fil d'Ariane et titre. */
export default function PageHero({ image, crumb, crumbTo, title, highlight, position, long = false }) {
  return (
    <section className="page-hero">
      <div className="page-hero__bg" style={{ backgroundImage: `url(${image})`, backgroundPosition: position }} />
      <div className="page-hero__overlay" />
      <Navbar />
      <div className="container page-hero__content">
        <nav className="breadcrumb" aria-label="Fil d'Ariane">
          <Link to="/">Accueil</Link>
          <span className="breadcrumb__sep">/</span>
          {crumbTo ? <Link to={crumbTo}>{crumb}</Link> : <span aria-current="page">{crumb}</span>}
        </nav>
        <h1 className={`page-hero__title ${long ? 'page-hero__title--long' : ''}`}>
          {title}
          <strong>{highlight}</strong>
        </h1>
      </div>
    </section>
  )
}
