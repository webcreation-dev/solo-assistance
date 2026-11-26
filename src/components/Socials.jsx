import { SOCIAL_LINKS } from '../data'
import { Facebook, Instagram, Linkedin, Tiktok, Youtube } from './Icons'

const SOCIALS = [
  { key: 'facebook', label: 'Facebook', Icon: Facebook },
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
  { key: 'linkedin', label: 'LinkedIn', Icon: Linkedin },
  { key: 'youtube', label: 'YouTube', Icon: Youtube },
  { key: 'tiktok', label: 'TikTok', Icon: Tiktok },
]

/* Icônes des réseaux sociaux. Tant qu'une adresse n'est pas renseignée (SOCIAL_LINKS dans data.js),
   l'icône reste affichée mais le clic ne fait rien (pas de saut en haut de page). */
export default function Socials({ size = 13 }) {
  return (
    <div className="footer__socials">
      {SOCIALS.map(({ key, label, Icon }) => {
        const url = SOCIAL_LINKS[key]
        return url ? (
          <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
            <Icon size={size} />
          </a>
        ) : (
          <a key={key} href="#" aria-label={`${label} (bientôt disponible)`} onClick={(e) => e.preventDefault()}>
            <Icon size={size} />
          </a>
        )
      })}
    </div>
  )
}
