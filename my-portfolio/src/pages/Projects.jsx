// src/pages/Projects.jsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { API_URL, fetchJSON, listFrom } from '../utils/api.js'   // <-- ajoute API_URL

export default function Projects() {
  const [items, setItems] = useState([])
  const [loading, setLoad] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    (async () => {
      try {
        const resp = await fetchJSON('/api/projects?populate=*') // <-- populate
        setItems(listFrom(resp))
      } catch (e) {
        setError(e.message)
      } finally {
        setLoad(false)
      }
    })()
  }, [])

  if (loading) return <div className="container">Chargement…</div>
  if (error)   return <div className="container">Erreur: {error}</div>

  return (
    <div className="container">
      <h1>Mes projets</h1>
      <div className="grid" style={{ marginTop: 16 }}>
        {items.map(p => (
          <article className="card" key={p.documentId ?? p.id ?? p.slug}>
            {/* ⬇️ INSÈRE L’IMAGE ICI */}
            {p.cover?.url && (
              <img
                src={`${API_URL}${p.cover.url}`}
                alt={p.title}
                style={{ width: '100%', borderRadius: 8, marginBottom: 8 }}
              />
            )}
            <h3><Link to={`/projects/${p.slug}`}>{p.title}</Link></h3>
            <small>Créé le {p.createdAt ? new Date(p.createdAt).toLocaleDateString() : '—'}</small>
            <p>{p.description}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
