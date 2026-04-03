import { categories } from '../data/mockData'

export function AboutPage() {
  return (
    <main>
      <section className="section">
        <h1>О компании</h1>
        <p>Производитель стройизоляторов с фокусом на качество, стандарты и профессиональную экспертизу.</p>
      </section>

      <section className="section">
        <h2>Про производство</h2>
        <p>Собственные линии, автоматизация контроля и материалы из проверенного сырья.</p>
      </section>

      <section className="section">
        <h2>Контроль качества</h2>
        <p>Лабораторный анализ, испытания на влагостойкость, паропроницаемость и механическую прочность.</p>
      </section>

      <section className="section">
        <h2>Ассортимент</h2>
        <p>Более {categories.length} групп материалов для кровли, стен, полов, фундаментов и ландшафта.</p>
      </section>

      <section className="section">
        <h2>Ключевые факты</h2>
        <div className="card-grid">
          <div className="card"><strong>10+</strong><p>лет на рынке</p></div>
          <div className="card"><strong>400+</strong><p>проектов в год</p></div>
          <div className="card"><strong>34</strong><p>региональных партнера</p></div>
          <div className="card"><strong>120</strong><p>сертификатов и техпаспорта</p></div>
        </div>
      </section>
    </main>
  )
}
