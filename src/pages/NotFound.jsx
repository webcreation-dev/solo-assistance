import Button from '../components/Button'
import PageHero from '../components/PageHero'

/* Affichée pour toute adresse inconnue (au lieu d'une page vide) */
export default function NotFound() {
  return (
    <>
      <PageHero image="/images/home-lien.jpg" crumb="Page introuvable" title="Page " highlight="introuvable" />
      <section className="who">
        <div className="container notfound">
          <p className="lead">
            Cette page n’existe pas ou a été déplacée. Pas d’inquiétude : vous pouvez revenir à l’accueil ou nous
            contacter directement.
          </p>
          <div className="notfound__actions">
            <Button tone="lime" to="/">
              Retour à l’accueil
            </Button>
            <Button tone="outline" to="/contact">
              Nous contacter
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
