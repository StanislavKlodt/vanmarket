import { useState } from 'react'
import type { FormEvent } from 'react'

export function ContactsPage() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const handleSubmit = (e: FormEvent) => { e.preventDefault(); setSent(true) }

  return (
    <main>
      <section className="section">
        <h1>Контакты</h1>
        <p>Офис, отдел продаж, партнерская линия и техподдержка.</p>
      </section>

      <section className="section">
        <div className="card-grid">
          <div className="card"><h3>Отдел продаж</h3><p>+7 495 123-45-67</p></div>
          <div className="card"><h3>Партнёрам</h3><p>partners@isolpro.ru</p></div>
          <div className="card"><h3>Техподдержка</h3><p>support@isolpro.ru</p></div>
        </div>
      </section>

      <section className="section">
        <h2>Форма связи</h2>
        {sent ? (
          <div className="card"><h3>Ваше сообщение отправлено</h3><p>Мы свяжемся в течение рабочего дня.</p></div>
        ) : (
          <form onSubmit={handleSubmit} style={{ maxWidth: '620px', display: 'grid', gap: '0.75rem' }}>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="ФИО" />
            <input required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" type="email" />
            <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Телефон" />
            <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Сообщение" rows={5} />
            <button className="button-primary" type="submit">Отправить</button>
          </form>
        )}
      </section>

      <section className="section">
        <h2>Адрес производства</h2>
        <p>Московская область, г. Мытищи, ул. Заводская, д. 12</p>
        <div style={{ marginTop: '0.9rem', background: '#e7eef3', borderRadius: '8px', height: '320px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5e737f' }}>
          Карта (фейковая)
        </div>
      </section>
    </main>
  )
}
