import './HeroSection.css';
import { menuData } from '../data/menuData';

function HeroSection({ addToCart }) {
  // Let's feature the top set
  const featuredSet = menuData.sets.find(s => s.id === 'set-prazdnichny');

  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <span className="badge">Хит продаж</span>
          <h2 className="hero-title">
            Набор <br />
            <span className="accent-text">"ПРАЗДНИЧНЫЙ"</span>
          </h2>
          <p className="hero-desc">{featuredSet?.description}</p>
          <div className="hero-price">
            <span className="price">{featuredSet?.price} ₽</span>
          </div>
          <button 
            className="btn btn-primary hero-btn"
            onClick={() => addToCart(featuredSet)}
          >
            В корзину
          </button>
        </div>
        <div className="hero-image-wrapper animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <img 
            src={featuredSet?.image} 
            alt="Праздничный набор" 
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
