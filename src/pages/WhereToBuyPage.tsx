import { useMemo, useState } from 'react'
import { regions } from '../data/mockData'

export function WhereToBuyPage() {
  const [filter, setFilter] = useState('')
  const selected = useMemo(() => regions.filter((item) => item.name.toLowerCase().includes(filter.toLowerCase())), [filter])

  return (
    <main>
      <section className="section">
        <h1>Где купить</h1>
        <p>Региональные дилеры и контакты для заказа.</p>
      </section>

      <section className="section">
        <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Поиск региона" style={{ padding: '0.75rem', width: '100%', maxWidth: '360px', borderRadius: '6px', border: '1px solid #d8dee2' }} />
      </section>

      <section className="section">
        <div className="card-grid">
          {selected.map((region) => (
            <article key={region.id} className="card">
              <h3>{region.name}</h3>
              {region.dealers.map((dealer) => (
                <div key={dealer.name} style={{ marginBottom: '0.75rem' }}>
                  <strong>{dealer.name}</strong>
                  <p style={{ margin: 0 }}>{dealer.address}</p>
                  <p style={{ margin: 0 }}>{dealer.phone}</p>
                </div>
              ))}
            </article>
          ))}
          {selected.length === 0 && <p>Нет дилеров в выбранном регионе.</p>}
        </div>
      </section>

      <section className="section">
        <h2>Не нашли точку продажи?</h2>
        <p>Сообщите нам, и мы подберём ближайшего дилера.</p>
        <button className="button-secondary" style={{ cursor: 'pointer' }}>Написать нам</button>
      </section>
    </main>
  )
}
