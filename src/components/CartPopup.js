import React from 'react';
import './CartPopup.css';

const CartPopup = ({ isOpen, onClose, cart, removeFromCart, updateQuantity }) => {
  if (!isOpen) return null;

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.prixVente * item.quantity), 0).toFixed(2);
  };

  return (
    <div className="cart-popup-overlay">
      <div className="cart-popup">
        <div className="cart-popup-header">
          <h2>Mon Panier</h2>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>
        
        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Votre panier est vide</p>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {cart.map(product => (
                <div key={product.code} className="cart-item">
                  <div className="cart-item-info">
                    <h3>{product.produit}</h3>
                    <p className="cart-item-price">{product.prixVente} €</p>
                    <p className="cart-item-details">
                      {product.categorie} | {product.famille} | Taille: {product.Taille}
                    </p>
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(product, Math.max(1, product.quantity - 1))}
                        disabled={product.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="quantity">{product.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(product, product.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button 
                      className="remove-cart-btn"
                      onClick={() => removeFromCart(product)}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div className="cart-total">
                <span>Total:</span>
                <span>{calculateTotal()} €</span>
              </div>
              <button className="checkout-btn">
                Passer la commande
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPopup;