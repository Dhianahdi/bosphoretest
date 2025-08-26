import React from 'react';
import './ProductPopup.css';

const ProductPopup = ({ isOpen, onClose, product, addToCart, toggleFavorite, isInCart, isFavorite }) => {
  if (!isOpen || !product) return null;

  const fields = [
    { label: 'Code', value: product.code },
    { label: 'Produit', value: product.produit },
    { label: 'Prix', value: `${product.prixVente} €` },
    { label: 'TVA', value: `${product.tva} %` },
    { label: 'Remise', value: `${product.remise} %` },
    { label: 'Catégorie', value: product.categorie },
    { label: 'Famille', value: product.famille },
    { label: 'Modèle', value: product.Modele },
    { label: 'Taille', value: product.Taille },
    { label: 'Design', value: product.Design },
    { label: 'Couleur', value: product.Couleur },
    { label: 'Genre', value: product.Gendre },
    { label: 'Statut', value: product.actif ? 'Actif' : 'Inactif' },
  ];

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-card" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>&times;</button>

        <h2 className="popup-title">{product.produit}</h2>

        <div className="popup-fields">
          {fields.map(({ label, value }) => (
            <div className="field-row" key={label}>
              <span className="field-label">{label}</span>
              <span className="field-value">{value}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ProductPopup;