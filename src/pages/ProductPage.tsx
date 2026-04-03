import { useParams, Link } from 'react-router-dom'
import { products, categories } from '../data/mockData'

export function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const product = products.find((item) => item.id === id)

  if (!product) {
    return (
      <main className="section">
        <h1>Товар не найден</h1>
        <p>Проверьте ссылку и вернитесь в каталог.</p>
      </main>
    )
  }

  const category = categories.find((cat) => cat.id === product.categoryId)

  return (
    <main>
      <section className="section">
        <h1>{product.name}</h1>
        <p>{product.brief}</p>
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
          <Link className="link-muted" to={`/category/${product.categoryId}`}>{category?.name}</Link>
          <span className="small-pill">{product.application.join(', ')}</span>
        </div>
      </section>

      <section className="section">
        <img src="/placeholder.svg" alt={product.name} style={{ width: '100%', borderRadius: '8px', maxHeight: '380px', objectFit: 'cover' }} onError={(e) => { e.currentTarget.src = '/placeholder.svg' }} />
      </section>

      <section className="section">
        <h2>Характеристики</h2>
        <ul>
          {Object.entries(product.properties).map(([key, value]) => (
            <li key={key}>{key}: {value}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Основные свойства</h2>
        <ul>
          {product.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      </section>

      <section className="section">
        <h2>Документы</h2>
        <ul>
          {product.docs.map((doc) => (
            <li key={doc.name}><a href={doc.url}>{doc.name}</a></li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Заказать</h2>
        <p>Выберите удобный путь для запроса коммерческого предложения или консультации.</p>
        <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
          <Link className="button-primary" to="/contacts">Запросить коммерческое предложение</Link>
          <Link className="button-secondary" to="/where-to-buy">Где купить</Link>
          <Link className="button-secondary" to="/contacts">Получить консультацию</Link>
        </div>
      </section>
    </main>
  )
}
