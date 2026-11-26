import { Link } from 'react-router-dom'
import { ArrowRight } from './Icons'

/**
 * Bouton "pilule" avec pastille ronde à droite.
 * tone: lime | navy | white | outline
 * `to` = lien interne (react-router), sinon `href`.
 */
export default function Button({ children, tone = 'lime', href = '#', to, icon, className = '', ...rest }) {
  const content = (
    <>
      <span className="btn__label">{children}</span>
      {tone !== 'outline' && <span className="btn__dot">{icon ?? <ArrowRight size={13} />}</span>}
    </>
  )
  const cls = `btn btn--${tone} ${className}`
  return to ? (
    <Link to={to} className={cls} {...rest}>
      {content}
    </Link>
  ) : (
    <a href={href} className={cls} {...rest}>
      {content}
    </a>
  )
}
