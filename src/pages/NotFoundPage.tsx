import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="section">
      <h1>Страница не найдена</h1>
      <p>Перейдите в каталог или на главную.</p>
      <Link className="button-secondary" to="/">На главную</Link>
    </main>
  )
}
