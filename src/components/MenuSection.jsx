import { menuData } from '../data/menuData';
import MenuCard from './MenuCard';
import './MenuSection.css';

function MenuSection({ activeCategory, setActiveCategory, addToCart }) {
  const categories = [
    { id: 'sets', label: 'Наборы' },
    { id: 'pizzas', label: 'Пиццы' },
    { id: 'rolls', label: 'Роллы' },
    { id: 'burgers', label: 'Бургеры' },
    { id: 'snacks', label: 'Закуски' },
    { id: 'drinks', label: 'Напитки' },
  ];

  const currentItems = menuData[activeCategory] || [];

  return (
    <section className="menu-section" id="menu">
      <div className="container">
        <h2 className="section-title">Наше Меню</h2>
        
        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {currentItems.map(item => (
            <MenuCard 
              key={item.id} 
              item={item} 
              onAdd={() => addToCart(item)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default MenuSection;
