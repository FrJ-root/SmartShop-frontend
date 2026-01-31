import { Link, Outlet, useLocation } from 'react-router-dom';
import { ShoppingBag, Users, Package, Home } from 'lucide-react';

const Layout = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <div className="app-container">
      {/* 1. Header (Full Width Background) */}
      <header className="header">
        {/* 2. Container (Centered Content) */}
        <div className="container">
          <Link to="/" className="logo">SmartShop<span>.</span></Link>

          <nav className="navbar">
            <Link to="/" className={`nav-link ${isActive('/')}`}>
              <Home size={18} /> Home
            </Link>
            <Link to="/products" className={`nav-link ${isActive('/products')}`}>
              <Package size={18} /> Products
            </Link>
            <Link to="/clients" className={`nav-link ${isActive('/clients')}`}>
              <Users size={18} /> Clients
            </Link>
            <Link to="/orders" className={`nav-link ${isActive('/orders')}`}>
              <ShoppingBag size={18} /> Orders
            </Link>
          </nav>
        </div>
      </header>

      {/* 3. Main Content (Dynamic) */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* 4. Footer (Full Width Background) */}
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} MicroTech Maroc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;