import { useState } from 'react'
import { ChevronDown, Search } from './Icons'

/* Recherche insensible à la casse et aux accents. */
export const normalize = (str) =>
  str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

/* Barre de recherche "pilule" : la recherche s'applique à l'envoi, et se vide quand le champ est effacé. */
export function SearchBar({ placeholder, onSearch, className = '' }) {
  const [draft, setDraft] = useState('')
  return (
    <form
      className={`jobs-search ${className}`}
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        onSearch(draft)
      }}
    >
      <Search size={17} />
      <input
        type="search"
        placeholder={placeholder}
        value={draft}
        onChange={(e) => {
          setDraft(e.target.value)
          if (!e.target.value) onSearch('')
        }}
        aria-label={placeholder}
      />
      <button type="submit">Rechercher</button>
    </form>
  )
}

export function Select({ label, value, onChange, placeholder, options, width = 200, className = '' }) {
  return (
    <label className={`jobs-select ${className}`}>
      <span className="jobs-select__label">{label}</span>
      <span className="jobs-select__field">
        <select value={value} onChange={(e) => onChange(e.target.value)} style={{ width }}>
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown size={15} />
      </span>
    </label>
  )
}

export function Chips({ items, allLabel, value, onChange }) {
  return (
    <div className="jobs-domains">
      {['', ...items].map((d) => (
        <button key={d || 'all'} type="button" className={`chip ${value === d ? 'is-active' : ''}`} onClick={() => onChange(d)}>
          {d || allLabel}
        </button>
      ))}
    </div>
  )
}
