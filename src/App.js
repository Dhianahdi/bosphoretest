import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

import ProductsPage from './components/ProductsPage';

function App() {
  return (
    <Router>
      <div className="App">
   
        
        <div className="container">
          <Routes>
       
            <Route path="/products" element={<ProductsPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
