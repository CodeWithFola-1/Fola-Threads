import { useState } from 'react';
import Card from './Card.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

import c1 from './assets/Diamond.jpg';
import c2 from './assets/Glasses.jpg';
import c3 from './assets/Jordan.jpg';
import c4 from './assets/LosAngeles.jpg';
import c5 from './assets/Marshmellow.jpg';
import c6 from './assets/Pyjamas.jpg';
import c7 from './assets/RealTree.jpg';
import c8 from './assets/Rhinestone.jpg';
import c9 from './assets/Versitle.jpg';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const products = [
    { id: 1, img: c1, name: "Diamond Cross Pendant", rating: "⭐Ratings (4.8 / 5.0)", price: 70 },
    { id: 2, img: c2, name: "Rhinestone Luxury Glasses", rating: "⭐Ratings (4.6 / 5.0)", price: 40 },
    { id: 3, img: c3, name: "Jordan Air Metallic Gold", rating: "⭐Ratings (4.3 / 5.0)", price: 120 },
    { id: 4, img: c4, name: "Flame Printed Jersey", rating: "⭐Ratings (4.2 / 5.0)", price: 50 },
    { id: 5, img: c5, name: "Marshmellow Hoodie", rating: "⭐Ratings (4.9 / 5.0)", price: 60 },
    { id: 6, img: c6, name: "Comfy Pyjamas", rating: "⭐Ratings (4.7 / 5.0)", price: 30 },
    { id: 7, img: c7, name: "Realtree Camo Tee-Shirt", rating: "⭐Ratings (4.1 / 5.0)", price: 35 },
    { id: 8, img: c8, name: "Rhinestone Belt", rating: "⭐Ratings (4.5 / 5.0)", price: 25 },
    { id: 9, img: c9, name: "Versatile Jacket", rating: "⭐Ratings (4.4 / 5.0)", price: 85 },
  ];

  const addToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const updateQty = (id, delta) => {
    setCart(prevCart => prevCart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalCartPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app-wrapper">
      <div className="bg-watermark">FOLA THREADS</div>
      
      <Header 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

    <div className="search-bar">
  <i className="fa-solid fa-magnifying-glass search-icon"></i>
  
  <input 
    className="search-input" 
    type="text" 
    placeholder="Search products..." 
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
  />
</div>

      <div className="Card-container">
        {filteredProducts.map(product => (
          <Card key={product.id} {...product} onAddToCart={() => addToCart(product)} />
        ))}
      </div>

      <Footer />

      {/* Cart Sidebar Implementation */}
      <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}></div>
      <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>🛒 Your Cart</h2>
          <button className="close-cart" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? <p className="cart-empty">Your cart is empty</p> : 
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.img} alt={item.name} />
                <div className="cart-item-info">
                  <div className="ci-name">{item.name}</div>
                  <div className="ci-price">${item.price}</div>
                </div>
                <div className="qty-controls">
                  <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>-</button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
              </div>
            ))
          }
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span style={{color: "white", fontSize: "30px"}}>Total:</span>
              <span className='total-price'>${totalCartPrice}</span>
            </div>
            <button className="checkout-btn" onClick={() => alert("Order Placed!")}>Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;