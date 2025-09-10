import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { API_URL, fetchJSON, listFrom } from '../utils/api.js'

export default function Projects() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true
    ;(async () => {
      try {
        // Strapi v5 — populate si tu as des images
        const resp = await fetchJSON('/api/projects')
        if (!isMounted) return
        setItems(listFrom(resp))
      } catch (e) {
        if (!isMounted) return
        setError(e.message || String(e))
      } finally {
        if (isMounted) setLoading(false)
      }
    })()
    return () => { isMounted = false }
  }, [])

  if (loading) return <div className="container">Chargement…</div>
  if (error)   return <div className="container">Erreur: {error}</div>

  return (
    <div className="container">
      <h1>Mes projets</h1>
      <p>Vous trouverez ci-dessous la liste de mes projets.</p>
      <div className="grid" style={{ marginTop: 16 }}>
        {items.map(p => (
          <article className="card" key={p.documentId ?? p.id ?? p.slug}>
            {/* Décommente si tu as un champ cover + populate=*
            {p.cover?.url && (
              <img
                src={`${API_URL}${p.cover.url}`}
                alt={p.title}
                style={{ width: '100%', borderRadius: 8, marginBottom: 8 }}
              />
            )} */}
            <h3><Link to={`/projects/${p.slug}`}>{p.title}</Link></h3>
            <small>Créé le {p.createdAt ? new Date(p.createdAt).toLocaleDateString() : '—'}</small>
            <p>{p.description}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
