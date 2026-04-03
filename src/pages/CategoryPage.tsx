import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { categories, products } from '../data/mockData'

export function CategoryPage() {
  const { id } = useParams<{ id: string }>()
  const category = categories.find((item) => item.id === id)
  const onCategory = useMemo(() => products.filter((product) => product.categoryId === id), [id])

  if (!category) {
    return (
      <main className="section">
        <h1>Категория не найдена</h1>
        <p>Проверьте URL и вернитесь в каталог.</p>
      </main>
    )
  }

  return (
    <main>
      <section className="section">
        <h1>{category.name}</h1>
        <p>{category.description}</p>
        <p>Применение: {category.applications.join(', ')}</p>
      </section>
      <section className="section">
        <h2>Как выбрать</h2>
        <ul>
          <li>Определите рабочие нагрузки и климат.</li>
          <li>Выберите набор по типу конструкции.</li>
          <li>Уточните требования к паро- и гидропроницаемости.</li>
        </ul>
      </section>
      <section className="section">
        <h2>Технические особенности</h2>
        <ul>
          <li>Устойчивость к УФ-излучению и механическим повреждениям.</li>
          <li>Сертифицировано по стандартам отрасли.</li>
          <li>Гарантированная паропроницаемость и прочность на разрыв.</li>
        </ul>
      </section>
      <section className="section">
        <h2>Где применяются</h2>
        <div className="card-grid">
          {category.applications.map((app) => (
            <article key={app} className="card"><h3>{app}</h3><p>Рекомендуем решение в этой категории.</p></article>
          ))}
        </div>
      </section>
      <section className="section">
        <h2>Продукты в категории</h2>
        <div className="card-grid">
          {onCategory.length > 0 ? onCategory.map((product) => (
            <article key={product.id} className="card">
              <img src="/placeholder.svg" alt={product.name} onError={(e) => { e.currentTarget.src = '/placeholder.svg' }} />
              <h3>{product.name}</h3>
              <p>{product.brief}</p>
              <Link className="link-muted" to={`/product/${product.id}`}>Подробнее →</Link>
            </article>
          )) : <p>Товаров пока нет в этой категории.</p>}
        </div>
      </section>
      <section className="section">
        <h2>Нужна помощь в подборе?</h2>
        <p>Оставьте запрос, и мы подберем комплектацию с учетом проекта.</p>
        <Link className="button-primary" to="/choose-material">Подобрать материал</Link>
      </section>
    </main>
  )
}
