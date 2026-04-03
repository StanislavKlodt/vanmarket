import { useState } from 'react'
import type { FormEvent } from 'react'
import { partners } from '../data/mockData'

export function PartnersPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ company: '', region: '', contact: '', phone: '', email: '', notes: '' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault(); setSubmitted(true)
  }

  return (
    <main>
      <section className="section">
        <h1>Партнёрам</h1>
        <p>Программа дилерства с адаптированными условиями, логистикой и поддержкой.</p>
      </section>

      <section className="section">
        <h2>Почему работать с нами</h2>
        <div className="card-grid">
          {partners.map((item) => (
            <article key={item.id} className="card"><h3>{item.title}</h3><p>{item.description}</p></article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Формат сотрудничества</h2>
        <p>Готовые комплекты, формулы под объемы, адаптация технической документации.</p>
      </section>

      <section className="section">
        <h2>Региональные поставки и складская сеть</h2>
        <p>Оптимизация отгрузок по регионам, наличие товарных остатков на складах.</p>
      </section>

      <section className="section">
        <h2>Запрос партнёрства</h2>
        {submitted ? (
          <div className="card"><h3>Спасибо, заявка принята.</h3><p>Мы свяжемся с вами в рабочие часы.</p></div>
        ) : (
          <form onSubmit={handleSubmit} style={{ maxWidth: '620px', display: 'grid', gap: '0.65rem' }}>
            <input required placeholder="Компания" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            <input required placeholder="Город / регион" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
            <input required placeholder="Контактное лицо" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
            <input required placeholder="Телефон" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input required placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <textarea placeholder="Комментарий" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            <button className="button-primary" type="submit">Отправить заявку</button>
          </form>
        )}
      </section>
    </main>
  )
}
