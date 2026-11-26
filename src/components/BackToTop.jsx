import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUp } from './Icons'

const SHOW_AFTER = 500 // px de défilement avant d'afficher le bouton flottant
const SIZE = 46 // taille du bouton flottant
const MARGIN = 24 // distance au coin bas-droit de l'écran

/**
 * Bouton "haut de page" flottant.
 * - Il apparaît en bas à droite quand on descend.
 * - Arrivé en bas de page, il glisse jusqu'à sa place dans le pied de page (slotRef) et s'y pose.
 * - Quand on remonte, il quitte le pied de page et revient se fixer dans le coin.
 * phase : floating (coin) → docking (vol vers le pied de page) → docked (posé) → leaving (départ du pied de page)
 */
export default function BackToTop({ slotRef }) {
  const [scrolled, setScrolled] = useState(false)
  const [atSlot, setAtSlot] = useState(false)
  const [phase, setPhase] = useState('floating')
  const [transform, setTransform] = useState(null)
  const btnRef = useRef(null)

  // Décalage entre le coin de l'écran et l'emplacement du pied de page
  const toSlot = () => {
    const s = slotRef.current?.getBoundingClientRect()
    if (!s) return null
    const vw = document.documentElement.clientWidth
    const vh = document.documentElement.clientHeight
    const cx = vw - MARGIN - SIZE / 2
    const cy = vh - MARGIN - SIZE / 2
    const dx = s.left + s.width / 2 - cx
    const dy = s.top + s.height / 2 - cy
    return `translate(${dx}px, ${dy}px) scale(${s.width / SIZE})`
  }

  // À chaque défilement : a-t-on assez descendu ? l'emplacement du pied de page est-il entièrement visible ?
  useEffect(() => {
    const check = () => {
      setScrolled(window.scrollY > SHOW_AFTER)
      const r = slotRef.current?.getBoundingClientRect()
      const vh = document.documentElement.clientHeight
      setAtSlot(!!r && r.top >= 0 && r.bottom <= vh)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [slotRef])

  useEffect(() => {
    if (atSlot && (phase === 'floating' || phase === 'leaving')) {
      if (!scrolled) {
        setPhase('docked') // page courte : rien à animer
        return
      }
      setTransform(toSlot())
      setPhase('docking')
    } else if (!atSlot && (phase === 'docked' || phase === 'docking')) {
      setTransform(toSlot()) // on part de l'emplacement du pied de page…
      setPhase('leaving')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [atSlot])

    useEffect(() => {
    if (phase === 'leaving') {
      // le bouton est affiché à l'emplacement du pied de page ; on force le navigateur à le "voir" là…
      btnRef.current?.getBoundingClientRect()
      // … puis on le relâche : la transition le ramène en glissant dans le coin
      const t = setTimeout(() => {
        setTransform(null)
        setPhase('floating')
      }, 20)
      return () => clearTimeout(t)
    }
    if (phase === 'docking') {
      const t = setTimeout(() => setPhase('docked'), 650) // durée de l'animation
      return () => clearTimeout(t)
    }
  }, [phase])

  // Le rond du pied de page n'est visible que lorsque le bouton y est posé
  useEffect(() => {
    slotRef.current?.classList.toggle('is-waiting', phase !== 'docked')
  }, [phase, slotRef])

  const hidden = phase === 'docked' || (phase === 'floating' && !scrolled)
  const className = [
    'back-to-top',
    hidden && 'is-hidden',
    (phase === 'docking' || phase === 'leaving') && 'is-travelling',
    (phase === 'leaving' || phase === 'docked') && 'no-transition',
  ]
    .filter(Boolean)
    .join(' ')

  return createPortal(
    <button
      ref={btnRef}
      type="button"
      className={className}
      style={{ transform: transform ?? undefined }}
      aria-label="Revenir en haut de la page"
      tabIndex={hidden ? -1 : 0}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUp size={16} />
    </button>,
    document.body,
  )
}
