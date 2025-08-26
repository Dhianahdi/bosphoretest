import React from 'react';
import './FavoritesPopup.css';

const FavoritesPopup = ({ isOpen, onClose, favorites, removeFromFavorites, addToCart }) => {
  if (!isOpen) return null;

  return (
    <div className="favorites-popup-overlay">
      <div className="favorites-popup">
        <div className="favorites-popup-header">
          <h2>Mes Favoris</h2>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>
        
        {favorites.length === 0 ? (
          <div className="empty-favorites">
            <p>Vous n'avez pas encore de favoris</p>
          </div>
        ) : (
          <div className="favorites-list">
            {favorites.map(product => (
              <div key={product.code} className="favorite-item">
                <div className="favorite-info">
                  <h3>{product.produit}</h3>
                  <p className="favorite-price">{product.prixVente} €</p>
                  <p className="favorite-details">
                    {product.categorie} | {product.famille} | Taille: {product.Taille}
                  </p>
                </div>
                <div className="favorite-actions">
                  <button 
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    Ajouter au panier
                  </button>
                  <button 
                    className="remove-favorite-btn"
                    onClick={() => removeFromFavorites(product)}
                  >
                    Retirer des favoris
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPopup;