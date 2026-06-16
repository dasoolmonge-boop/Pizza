import './Header.css';

function Header({ cartCount, openCart, onNavClick }) {
  return (
    <header className="header glass">
      <div className="container header-content">
        <div className="logo">
          <h1>Pizza<span className="accent-text">Ria</span></h1>
        </div>
        <nav className="nav-links">
          <a href="#menu" onClick={() => onNavClick('sets')}>Наборы</a>
          <a href="#menu" onClick={() => onNavClick('pizzas')}>Пиццы</a>
          <a href="#menu" onClick={() => onNavClick('rolls')}>Роллы</a>
          <a href="#menu" onClick={() => onNavClick('burgers')}>Бургеры</a>
          <a href="#menu" onClick={() => onNavClick('snacks')}>Закуски</a>
        </nav>
        <div className="header-actions">
          <a href="tel:+79235457700" className="phone-btn">
            8 (923) 545 77 00
          </a>
          <button className="cart-btn btn btn-primary" onClick={openCart}>
            Корзина {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
