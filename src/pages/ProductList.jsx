import React, { useState, useEffect } from 'react';
import { productService } from '../services/productService';
import { Search, Trash2, Plus } from 'lucide-react';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    loadProducts();
  }, [page, search]);

  const loadProducts = async () => {
    try {
      const response = await productService.getAll(page, 10, search);
      // The API returns a Page object; content is in response.data.content
      setProducts(response.data.content);
    } catch (error) {
      console.error("Failed to load products", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await productService.delete(id);
        loadProducts(); // Refresh the list
      } catch (error) {
        alert("Error: " + error.response?.data?.message);
      }
    }
  };

  return (
    <div className="container">
      <h2>Products Management</h2>

      {/* Search Bar  */}
      <div className="toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="btn-primary"><Plus size={18} /> New Product</button>
      </div>

      {/* Product Table [cite: 131] */}
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price (HT)</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.unitPriceHT.toFixed(2)} DH</td>
              <td>{product.stockAvailable}</td>
              <td>
                <button onClick={() => handleDelete(product.id)} className="btn-icon">
                  <Trash2 size={18} color="red" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;