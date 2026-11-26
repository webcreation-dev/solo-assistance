import { Link, useParams } from 'react-router-dom'
import { ARTICLES, cityName } from '../data'
import ArticleCard from '../components/ArticleCard'
import Button from '../components/Button'
import Contact from '../components/Contact'
import { ArrowLeft, Share } from '../components/Icons'
import PageHero from '../components/PageHero'
import { sharePage } from '../components/share'
import NotFound from './NotFound'

export default function ArticlePage() {
  const { slug } = useParams()
  const article = ARTICLES.find((a) => a.slug === slug)
  if (!article) return <NotFound />

  // "À lire aussi" : même thème d'abord, puis les plus récents
  const related = [
    ...ARTICLES.filter((a) => a.slug !== slug && a.category === article.category),
    ...ARTICLES.filter((a) => a.slug !== slug && a.category !== article.category),
  ].slice(0, 3)

  return (
    <>
      <PageHero image={article.image} crumb="Conseils" crumbTo="/actualites" title={article.title} long />

      <section className="article">
        <div className="container article__inner">
          <Link to="/actualites" className="link-arrow article__back">
            <ArrowLeft size={13} /> Tous les conseils
          </Link>
          <div className="news-meta article__meta">
            <span className="news-meta__cat">{article.category}</span>
            <span className="news-meta__date">{article.date}</span>
            {article.city && <span className="news-meta__date">{cityName(article.city)}</span>}
          </div>
          <p className="article__lead">{article.text}</p>
          <div className="article__img">
            <img src={article.image} alt="" />
          </div>
          <div className="article__soon">
            <strong>L’article complet sera publié très prochainement.</strong>
            <p>En attendant, nos conseillers répondent à toutes vos questions sur ce sujet.</p>
            <div className="article__soon-actions">
              <Button tone="navy" to="/contact">
                Être rappelé
              </Button>
              <button className="share-btn" aria-label="Partager l’article" onClick={() => sharePage(article.title, `/actualites/${slug}`)}>
                <Share size={12} />
              </button>
            </div>
          </div>
        </div>

        <div className="container article__related">
          <h2 className="title">
            À lire <strong>aussi</strong>
          </h2>
          <div className="articles-grid">
            {related.map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  )
}
