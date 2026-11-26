/* Partage d'une page : menu de partage du téléphone si disponible, sinon copie du lien. */
export function sharePage(title, path) {
  const url = new URL(path, window.location.origin).href
  if (navigator.share) return navigator.share({ title, url }).catch(() => {})
  navigator.clipboard?.writeText(url)
}
