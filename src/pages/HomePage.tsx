import { Link } from 'react-router-dom'
import { categories, products, taskSelectors, docs } from '../data/mockData'
import './HomePage.css'

export function HomePage() {
  return (
    <main>
      <section className="section hero-section">
        <h1>Производство изоляционных материалов для кровли, стен и перекрытий</h1>
        <p>Защита конструкций от влаги, пара и ветра на каждом этапе строительства.</p>
        <div className="button-row">
          <Link className="button-primary" to="/catalog">Каталог продукции</Link>
          <Link className="button-secondary" to="/choose-material">Подобрать материал</Link>
        </div>
        <div className="sub-links">
          <Link to="/partners">Партнёрам</Link>
          <Link to="/where-to-buy">Где купить</Link>
          <Link to="/about#documents">Документы и сертификаты</Link>
        </div>
      </section>

      <section className="section">
        <h2>Основные категории продукции</h2>
        <p>Ассортимент для профессиональных проектов и частных задач.</p>
        <div className="card-grid">
          {categories.map((cat) => (
            <article key={cat.id} className="card">
              <img src={cat.image} alt={cat.name} />
              <h3>{cat.name}</h3>
              <p>{cat.subtitle}</p>
              <p>{cat.description}</p>
              <Link className="link-muted" to={`/category/${cat.id}`}>Смотреть категорию →</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Подбор по задаче</h2>
        <p>Начните с конструкции, чтобы увидеть подходящие решения.</p>
        <div className="card-grid small-card-grid">
          {taskSelectors.map((task) => (
            <Link key={task.id} to={`/choose-material?filter=${task.id}`} className="card">
              <h3>{task.label}</h3>
              <p>Рекомендованный профиль: {task.tags.join(', ')}</p>
              <span className="small-pill">Перейти</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>О производстве</h2>
        <p>Собственное производство, контроль качества на каждом этапе и логистика по всей стране.</p>
        <div className="card-grid">
          <div className="card"><h3>Стабильное качество</h3><p>Сертификаты, лабораторный контроль, партия не отправляется без проверки.</p></div>
          <div className="card"><h3>Широкий ассортимент</h3><p>8 продуктовых направлений для разных задач и бюджетов.</p></div>
          <div className="card"><h3>Профессиональные решения</h3><p>Материалы для строителей, дилеров и частных клиентов.</p></div>
          <div className="card"><h3>Логистика</h3><p>Собственные склады и доставка по регионам, удобные условия для партнеров.</p></div>
        </div>
      </section>

      <section className="section">
        <h2>Популярные продукты</h2>
        <p>Решения, которые часто выбирают для сложных и стандартных объектов.</p>
        <div className="card-grid">
          {products.map((product) => (
            <article key={product.id} className="card">
              <img src="/placeholder.svg" alt={product.name} onError={(e) => { e.currentTarget.src = '/placeholder.svg' }} />
              <h3>{product.name}</h3>
              <p>{product.brief}</p>
              <p>{product.features.slice(0, 3).join(' • ')}</p>
              <Link className="link-muted" to={`/product/${product.id}`}>Подробнее →</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section audience-block">
        <h2>Коммерческие сценарии</h2>
        <div className="card-grid">
          <div className="card"><h3>Оптовым клиентам</h3><p>Условия и коммерческое предложение под проекты.</p><Link className="link-muted" to="/contacts">Запросить КП →</Link></div>
          <div className="card"><h3>Партнёрам</h3><p>Программа дилерства и маркетинговая поддержка.</p><Link className="link-muted" to="/partners">Узнать условия →</Link></div>
          <div className="card"><h3>Строительным компаниям</h3><p>Проектная комплектация и оперативные поставки.</p><Link className="link-muted" to="/choose-material">Подобрать решение →</Link></div>
          <div className="card"><h3>Частным покупателям</h3><p>Пошаговый выбор и адреса дилеров по регионам.</p><Link className="link-muted" to="/where-to-buy">Где купить →</Link></div>
        </div>
      </section>

      <section className="section">
        <h2>Партнёрство</h2>
        <p>Доступ к стабильным объемам, сервисам и документообороту.</p>
        <div className="card-grid">
          <div className="card"><h3>Профессиональная поддержка</h3><p>Менеджеры, техснаб и коммерческая служба в рабочем режиме.</p></div>
          <div className="card"><h3>Документы</h3><p>Прайсы, сертификаты, РЭС и регламенты выпуска доступны в разделе.</p></div>
        </div>
        <Link className="button-secondary" to="/partners">Стать партнёром</Link>
      </section>

      <section className="section">
        <h2>Где купить</h2>
        <p>Сетевые и региональные дилеры, маркетплейсы и прямые поставки.</p>
        <Link className="button-primary" to="/where-to-buy">Посмотреть точки</Link>
      </section>

      <section className="section" id="documents">
        <h2>Документы и сертификаты</h2>
        <ul>
          {docs.map((item) => (
            <li key={item.id}><Link className="link-muted" to="/about">{item.name}</Link></li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Контакты</h2>
        <p>Отдел продаж, партнерская поддержка и сервисное сопровождение.</p>
        <div className="card-grid">
          <div className="card"><h3>Отдел продаж</h3><p>+7 495 123-45-67</p></div>
          <div className="card"><h3>Партнёрская линия</h3><p>partners@isolpro.ru</p></div>
          <div className="card"><h3>Технические вопросы</h3><p>support@isolpro.ru</p></div>
        </div>
        <Link className="button-secondary" to="/contacts">Написать в отдел продаж</Link>
      </section>
    </main>
  )
}
