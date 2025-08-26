import React, { useState, useEffect } from 'react';
import ProductPopup from './ProductPopup';
import FavoritesPopup from './FavoritesPopup';
import CartPopup from './CartPopup';
import { products as fallbackProducts } from '../data/products';
import './ProductsPage.css';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filters, setFilters] = useState({
    categorie: '',
    famille: '',
    Gendre: '',
    actif: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isFavoritesPopupOpen, setIsFavoritesPopupOpen] = useState(false);
  const [isCartPopupOpen, setIsCartPopupOpen] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;

  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Fetch ou fallback
  useEffect(() => {
    fetch('http://192.168.1.33:3015/products/produits')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur fetch produits:', err);
        setError('Impossible de charger les produits depuis le serveur. Chargement des données locales...');
        setTimeout(() => {
          setProducts(fallbackProducts);
          setError(null);
          setLoading(false);
        }, 5000);
      });
  }, []);

  // localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedFavorites = localStorage.getItem('favorites');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // filtres + recherche
  useEffect(() => {
    let result = [...products];
    if (filters.categorie) result = result.filter(p => p.categorie === filters.categorie);
    if (filters.famille) result = result.filter(p => p.famille === filters.famille);
    if (filters.Gendre) result = result.filter(p => p.Gendre === filters.Gendre);
    if (filters.actif !== '') {
      const isActive = filters.actif === 'true';
      result = result.filter(p => p.actif === (isActive ? 1 : 0));
    }
    if (searchTerm) {
      result = result.filter(p =>
        p.produit?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredProducts(result);
    setCurrentPage(1);
  }, [filters, searchTerm, products]);

  const handleFilterChange = e => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setFilters({ categorie: '', famille: '', Gendre: '', actif: '' });
    setSearchTerm('');
  };

  const openProductDetails = product => {
    setSelectedProduct(product);
    setIsPopupOpen(true);
  };
  const closePopup = () => setIsPopupOpen(false);
  const openFavoritesPopup = () => setIsFavoritesPopupOpen(true);
  const closeFavoritesPopup = () => setIsFavoritesPopupOpen(false);
  const openCartPopup = () => setIsCartPopupOpen(true);
  const closeCartPopup = () => setIsCartPopupOpen(false);

  const addToCart = (e, product) => {
    e?.stopPropagation();
    if (!cart.some(c => c.code === product.code)) {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = product => {
    setCart(cart.filter(item => item.code !== product.code));
  };

  const updateQuantity = (product, newQuantity) => {
    setCart(cart.map(item =>
      item.code === product.code ? { ...item, quantity: newQuantity } : item
    ));
  };

  const toggleFavorite = (e, product) => {
    e?.stopPropagation();
    const isFav = favorites.some(f => f.code === product.code);
    setFavorites(isFav ? favorites.filter(f => f.code !== product.code) : [...favorites, product]);
  };

  const removeFromFavorites = product => {
    setFavorites(favorites.filter(f => f.code !== product.code));
  };

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const categories = [...new Set(products.map(p => p.categorie))];
  const familles = [...new Set(products.map(p => p.famille))];
  const genders = [...new Set(products.map(p => p.Gendre))];

  if (loading) return (
    <div className="loader-container">
      <svg className="spinner" viewBox="0 0 50 50">
        <circle cx="25" cy="25" r="20" fill="none" strokeWidth="5"></circle>
      </svg>
      <p>Chargement des produits…</p>
    </div>
  );

  return (
    <div className="products-page">
      <h1>Catalogue de Produits</h1>

      {error && <div className="error-banner">{error}</div>}

      <div className="cart-favorites-summary">
        <button className="btn-modern btn-cart" onClick={openCartPopup} aria-label="Voir le panier">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM5.6 4h14.7l-1.8 7.9H7.4L5.6 4zm2.2 2L8.4 8h10.2l1.1-4H7.8z"/>
          </svg>
          Panier ({cart.length})
        </button>

        <button className="btn-modern btn-favorites" onClick={openFavoritesPopup} aria-label="Voir les favoris">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          Favoris ({favorites.length})
        </button>
      </div>

      {/* Barre de recherche */}
      <div className="filters-container">
        <input
          type="text"
          placeholder="Rechercher un produit…"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select name="categorie" value={filters.categorie} onChange={handleFilterChange}>
          <option value="">Catégorie</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select name="famille" value={filters.famille} onChange={handleFilterChange}>
          <option value="">Famille</option>
          {familles.map(f => <option key={f} value={f}>{f}</option>)}
        </select>

        <select name="Gendre" value={filters.Gendre} onChange={handleFilterChange}>
          <option value="">Genre</option>
          {genders.map(g => <option key={g} value={g}>{g}</option>)}
        </select>

        <select name="actif" value={filters.actif} onChange={handleFilterChange}>
          <option value="">Statut</option>
          <option value="true">Actif</option>
          <option value="false">Inactif</option>
        </select>

        <button onClick={resetFilters}>Réinitialiser</button>
      </div>

      <table className="products-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Produit</th>
            <th>Prix</th>
            <th>Catégorie</th>
            <th>Famille</th>
            <th>Genre</th>
            <th>Taille</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentProducts.map(p => (
            <tr key={p.code} onClick={() => openProductDetails(p)}>
              <td>{p.code}</td>
              <td>{p.produit}</td>
              <td>{p.prixVente} €</td>
              <td>{p.categorie}</td>
              <td>{p.famille}</td>
              <td>{p.Gendre}</td>
              <td>{p.Taille}</td>
              <td>{p.actif ? 'Actif' : 'Inactif'}</td>
              <td>
                <button
                  onClick={e => toggleFavorite(e, p)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    color: favorites.some(f => f.code === p.code) ? '#e11d48' : '#111'
                  }}
                >
                  ♥
                </button>
                <button
                  onClick={e => addToCart(e, p)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    color: '#2563eb',
                    marginLeft: '0.5rem'
                  }}
                >
                  🛒
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} disabled={currentPage === 1}>Préc</button>
        {[...Array(totalPages)].map((_, i) => (
          <button key={i + 1} className={currentPage === i + 1 ? 'active' : ''} onClick={() => setCurrentPage(i + 1)}>
            {i + 1}
          </button>
        ))}
        <button onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}>Suiv</button>
      </div>

      <ProductPopup
        isOpen={isPopupOpen}
        onClose={closePopup}
        product={selectedProduct}
        addToCart={addToCart}
        toggleFavorite={toggleFavorite}
        isInCart={selectedProduct ? cart.some(c => c.code === selectedProduct.code) : false}
        isFavorite={selectedProduct ? favorites.some(f => f.code === selectedProduct.code) : false}
      />

      <FavoritesPopup
        isOpen={isFavoritesPopupOpen}
        onClose={closeFavoritesPopup}
        favorites={favorites}
        removeFromFavorites={removeFromFavorites}
        addToCart={p => addToCart(null, p)}
      />

      <CartPopup
        isOpen={isCartPopupOpen}
        onClose={closeCartPopup}
        cart={cart}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
      />
    </div>
  );
};

export default ProductsPage;