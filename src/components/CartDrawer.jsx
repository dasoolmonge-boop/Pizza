import './CartDrawer.css';

function CartDrawer({ isOpen, onClose, items, updateQuantity, total, onCheckout }) {
  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-drawer glass" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Корзина</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <div className="empty-cart">
              <p>Ваша корзина пуста</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <span className="cart-item-price">{item.price} ₽</span>
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <span>Итого:</span>
            <span>{total} ₽</span>
          </div>
          <button 
            className="btn btn-primary checkout-btn" 
            disabled={items.length === 0}
            onClick={onCheckout}
          >
            Оформить заказ
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartDrawer;
