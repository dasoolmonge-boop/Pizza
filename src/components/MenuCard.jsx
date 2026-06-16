import './MenuCard.css';

function MenuCard({ item, onAdd }) {
  return (
    <div className="menu-card glass animate-fade-in">
      <div className="card-image-wrapper">
        <img src={item.image} alt={item.name} className="card-image" />
        {item.discount && <span className="discount-badge">{item.discount}</span>}
      </div>
      <div className="card-content">
        <h3 className="card-title">{item.name}</h3>
        <p className="card-desc">{item.description}</p>
        <div className="card-footer">
          <div className="price-block">
            {item.oldPrice && <span className="old-price">{item.oldPrice} ₽</span>}
            <span className="price">{item.price} ₽</span>
          </div>
          <button className="add-btn btn btn-primary" onClick={onAdd}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default MenuCard;
