import { Link } from 'react-router-dom'
import './Footer.css'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <h4>ISOLPRO</h4>
          <p>Производство изоляционных материалов для строительных конструкций.</p>
          <p>г. Москва, ул. Заводская, 12</p>
        </div>
        <div>
          <h4>Меню</h4>
          <ul>
            <li><Link to="/catalog">Продукция</Link></li>
            <li><Link to="/choose-material">Подобрать материал</Link></li>
            <li><Link to="/where-to-buy">Где купить</Link></li>
            <li><Link to="/partners">Партнёрам</Link></li>
          </ul>
        </div>
        <div>
          <h4>Контакты</h4>
          <p>Отдел продаж: +7 495 123-45-67</p>
          <p>Email: info@isolpro.ru</p>
          <p>Сервис: support@isolpro.ru</p>
        </div>
      </div>
      <p className="footer-copy">© 2026 ISOLPRO. Все права защищены.</p>
    </footer>
  )
}
