import Button from './Button'
import { Swap } from './Icons'

export default function Recruitment() {
  return (
    <section className="panel panel--navy recruit" id="emplois">
      <div className="container recruit__grid">
        <div className="recruit__col recruit__col--left">
          <h2>Un proche seul ?</h2>
          <p>
            Confiez-nous son accompagnement : appels réguliers, visites et assistance 24h/24, pour que vous soyez
            rassuré.
          </p>
          <Button tone="lime" to="/contact">Demander un accompagnement</Button>
        </div>

        <div className="recruit__visual">
          <div className="recruit__circle">
            <img src="/images/home-appel.jpg" alt="" style={{ objectPosition: '48% 30%' }} />
          </div>
          <div className="recruit__circle">
            <img src="/images/equipe.jpg" alt="" />
          </div>
          <span className="recruit__swap">
            <Swap size={16} />
          </span>
        </div>

        <div className="recruit__col">
          <h2>
            Rejoignez
            <br />
            nos équipes
          </h2>
          <p>
            Assistants sociaux, aides à domicile : nous recrutons des personnes attentives et fiables pour accompagner
            nos bénéficiaires.
          </p>
          <Button tone="white" to="/emplois">Voir les offres d'emploi</Button>
        </div>
      </div>
    </section>
  )
}
