import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../data/mockData'

export function CatalogPage() {
  const [query, setQuery] = useState('')
  const filtered = categories.filter((cat) => cat.name.toLowerCase().includes(query.toLowerCase()) || cat.subtitle.toLowerCase().includes(query.toLowerCase()))

  return (
    <main>
      <section className="section">
        <h1>Каталог продукции</h1>
        <p>Обзор основных линеек продукции и переход к подробной информации.</p>
        <div style={{ marginBottom: '1rem' }}>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск по категориям" style={{ padding: '0.7rem', width: '100%', maxWidth: '420px', borderRadius: '6px', border: '1px solid #d8dee2' }} />
        </div>
        <div className="card-grid">
          {filtered.map((cat) => (
            <article key={cat.id} className="card">
              <img src={cat.image} alt={cat.name} />
              <h3>{cat.name}</h3>
              <p>{cat.subtitle}</p>
              <p>{cat.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link className="link-muted" to={`/category/${cat.id}`}>Открыть →</Link>
                <span className="small-pill">{cat.applications.join(', ')}</span>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <p>Ничего не найдено. Проверьте запрос.</p>}
        </div>
      </section>
    </main>
  )
}
