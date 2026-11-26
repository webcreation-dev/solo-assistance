import { Link } from 'react-router-dom'
import { NEWS, slugify } from '../data'
import { sharePage } from './share'
import { SectionHead } from './Formations'
import { ArrowRight, Share } from './Icons'

function Meta({ item }) {
  return (
    <div className="news-meta">
      <span className="news-meta__cat">{item.category}</span>
      <span className="news-meta__date">{item.date}</span>
    </div>
  )
}

function Actions({ item }) {
  const to = `/actualites/${slugify(item.title)}`
  return (
    <div className="news-actions">
      <Link to={to} className="news-actions__read">
        Lire l'article
        <span className="round-btn">
          <ArrowRight size={13} />
        </span>
      </Link>
      <button className="share-btn" aria-label="Partager" onClick={() => sharePage(item.title, to)}>
        <Share size={12} />
      </button>
    </div>
  )
}

export default function News() {
  const [main, ...side] = NEWS
  return (
    <section className="panel panel--beige news" id="actualites">
      <div className="container">
        <SectionHead
          title="Conseils &"
          strong="actualités"
          text="Conseils pour bien vivre seul, prévention santé et nouvelles de la société."
          link="Toutes les actualités"
          to="/actualites"
        />
        <div className="news__grid">
          <article className="news-card news-card--main">
            <div className="news-card__img">
              <img src={main.image} alt="" loading="lazy" />
            </div>
            <div className="news-card__body">
              <Meta item={main} />
              <h3>{main.title}</h3>
              <p>{main.text}</p>
              <Actions item={main} />
            </div>
          </article>
          <div className="news__side">
            {side.map((n) => (
              <article key={n.title} className="news-card news-card--row">
                <div className="news-card__img">
                  <img src={n.image} alt="" loading="lazy" />
                </div>
                <div className="news-card__body">
                  <Meta item={n} />
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                  <Actions item={n} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
