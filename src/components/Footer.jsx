import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-info">
          <h2>Pizza<span className="accent-text">Ria</span></h2>
          <p>Вкусная пицца и быстрая доставка.</p>
        </div>
        <div className="footer-contacts">
          <h3>Контакты</h3>
          <p>Телефон: <a href="tel:+79235457700">8 (923) 545 77 00</a></p>
          <p>Instagram: <a href="https://instagram.com/pizzaria_kzl" target="_blank" rel="noreferrer">@pizzaria_kzl</a></p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} PizzaRia. Все права защищены.</p>
      </div>
    </footer>
  );
}

export default Footer;
