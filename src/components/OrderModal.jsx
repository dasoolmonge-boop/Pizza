import { useState } from 'react';
import './OrderModal.css';

function OrderModal({ isOpen, onClose, items, total }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    comment: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Format order for WhatsApp
    let orderText = `*Новый заказ из PizzaRia*\n\n`;
    items.forEach(item => {
      orderText += `▪️ ${item.name} x${item.quantity} = ${item.price * item.quantity} ₽\n`;
    });
    orderText += `\n*Итого: ${total} ₽*\n\n`;
    orderText += `*Данные клиента:*\nИмя: ${formData.name}\nТелефон: ${formData.phone}\nАдрес: ${formData.address}`;
    if (formData.comment) {
      orderText += `\nКомментарий: ${formData.comment}`;
    }

    const encodedText = encodeURIComponent(orderText);
    const waUrl = `https://wa.me/79235457700?text=${encodedText}`;
    
    window.open(waUrl, '_blank');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Оформление заказа</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <form className="order-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Имя</label>
            <input 
              type="text" 
              name="name" 
              required 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="Иван Иванов"
            />
          </div>
          
          <div className="form-group">
            <label>Телефон</label>
            <input 
              type="tel" 
              name="phone" 
              required 
              value={formData.phone} 
              onChange={handleChange} 
              placeholder="+7 (999) 000-00-00"
            />
          </div>
          
          <div className="form-group">
            <label>Адрес доставки</label>
            <input 
              type="text" 
              name="address" 
              required 
              value={formData.address} 
              onChange={handleChange} 
              placeholder="ул. Ленина, д. 1, кв. 1"
            />
          </div>

          <div className="form-group">
            <label>Комментарий к заказу (необязательно)</label>
            <textarea 
              name="comment" 
              rows="2" 
              value={formData.comment} 
              onChange={handleChange} 
              placeholder="Код домофона, количество персон и т.д."
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary submit-btn">
            Заказать на {total} ₽
          </button>
          <p className="wa-hint">Заказ будет оформлен через WhatsApp</p>
        </form>
      </div>
    </div>
  );
}

export default OrderModal;
