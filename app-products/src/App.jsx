import React, { useState, useEffect } from 'react';
import './styles.css';

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 129.99,
    stock: 45,
    image: '🎧',
    description: 'High-quality wireless headphones with noise cancellation'
  },
  {
    id: 2,
    name: 'Smart Watch',
    category: 'Electronics',
    price: 299.99,
    stock: 23,
    image: '⌚',
    description: 'Feature-rich smartwatch with fitness tracking'
  },
  {
    id: 3,
    name: 'Laptop Backpack',
    category: 'Accessories',
    price: 49.99,
    stock: 67,
    image: '🎒',
    description: 'Durable backpack with laptop compartment'
  },
  {
    id: 4,
    name: 'Mechanical Keyboard',
    category: 'Electronics',
    price: 159.99,
    stock: 34,
    image: '⌨️',
    description: 'RGB mechanical keyboard with cherry switches'
  },
  {
    id: 5,
    name: 'Desk Lamp',
    category: 'Home',
    price: 39.99,
    stock: 89,
    image: '💡',
    description: 'LED desk lamp with adjustable brightness'
  },
  {
    id: 6,
    name: 'Water Bottle',
    category: 'Accessories',
    price: 24.99,
    stock: 156,
    image: '🧴',
    description: 'Insulated water bottle keeps drinks cold for 24h'
  },
  {
    id: 7,
    name: 'Wireless Mouse',
    category: 'Electronics',
    price: 59.99,
    stock: 78,
    image: '🖱️',
    description: 'Ergonomic wireless mouse with precision tracking'
  },
  {
    id: 8,
    name: 'Notebook Set',
    category: 'Stationery',
    price: 19.99,
    stock: 203,
    image: '📓',
    description: 'Premium notebook set with lined pages'
  }
];

function App() {
  const [theme, setTheme] = useState('light');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    // Get current theme
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    setTheme(currentTheme);

    // Listen for theme changes
    const handleThemeChange = (event) => {
      setTheme(event.detail.theme);
    };

    window.addEventListener('theme-changed', handleThemeChange);
    return () => window.removeEventListener('theme-changed', handleThemeChange);
  }, []);

  const categories = ['All', ...new Set(MOCK_PRODUCTS.map(p => p.category))];

  const filteredProducts = MOCK_PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className={`products-container ${theme}`}>
      {!selectedProduct ? (
        <>
          <div className="products-header">
            <h1>Products Catalog</h1>
            <p>Browse our collection of {MOCK_PRODUCTS.length} products</p>
          </div>

          <div className="filters-section">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="products-stats">
            <span>Showing {filteredProducts.length} products</span>
          </div>

          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.image}</div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-category">{product.category}</p>
                  <p className="product-description">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price}</span>
                    <span className="product-stock">
                      {product.stock > 50 ? '✅' : product.stock > 20 ? '⚠️' : '🔴'} 
                      {' '}{product.stock} in stock
                    </span>
                  </div>
                  <button
                    className="view-details-btn"
                    onClick={() => setSelectedProduct(product)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-products">
              <h2>No products found</h2>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </>
      ) : (
        <div className="product-detail">
          <button 
            className="back-btn"
            onClick={() => setSelectedProduct(null)}
          >
            ← Back to Products
          </button>

          <div className="detail-content">
            <div className="detail-image">
              {selectedProduct.image}
            </div>
            <div className="detail-info">
              <span className="detail-category">{selectedProduct.category}</span>
              <h1 className="detail-name">{selectedProduct.name}</h1>
              <p className="detail-description">{selectedProduct.description}</p>
              
              <div className="detail-price-section">
                <span className="detail-price">${selectedProduct.price}</span>
                <span className="detail-stock">
                  {selectedProduct.stock > 50 ? '✅ In Stock' : 
                   selectedProduct.stock > 20 ? '⚠️ Limited Stock' : 
                   '🔴 Low Stock'} 
                  {' '}({selectedProduct.stock} available)
                </span>
              </div>

              <div className="detail-actions">
                <button className="add-to-cart-btn">
                  🛒 Add to Cart
                </button>
                <button className="wishlist-btn">
                  ❤️ Add to Wishlist
                </button>
              </div>

              <div className="product-specs">
                <h3>Product Details</h3>
                <div className="spec-row">
                  <span className="spec-label">Product ID:</span>
                  <span className="spec-value">#{selectedProduct.id}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Category:</span>
                  <span className="spec-value">{selectedProduct.category}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Availability:</span>
                  <span className="spec-value">{selectedProduct.stock} units</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Shipping:</span>
                  <span className="spec-value">Free shipping on orders over $50</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
