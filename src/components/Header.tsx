import { Link, NavLink } from 'react-router-dom'
import './Header.css'

export function Header() {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="topbar-left">
          <a href="tel:+74951234567">+7 495 123-45-67</a>
          <a href="mailto:info@isolpro.ru">info@isolpro.ru</a>
        </div>
        <div className="topbar-right">
          <Link to="/where-to-buy">Где купить</Link>
          <Link to="/partners">Партнёрам</Link>
          <Link to="/contacts" className="link-secondary">Заказать звонок</Link>
        </div>
      </div>

      <div className="main-nav">
        <Link to="/" className="brand">
          ISOLPRO
        </Link>
        <nav className="main-menu">
          <NavLink to="/catalog">Продукция</NavLink>
          <NavLink to="/choose-material">Подобрать материал</NavLink>
          <NavLink to="/partners">Партнёрам</NavLink>
          <NavLink to="/where-to-buy">Где купить</NavLink>
          <NavLink to="/about">О компании</NavLink>
          <NavLink to="/contacts">Контакты</NavLink>
        </nav>
        <Link to="/contacts" className="btn-ghost">Связаться с отделом продаж</Link>
      </div>
    </header>
  )
}
