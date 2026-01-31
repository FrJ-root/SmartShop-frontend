import { ShieldCheck, Zap, BarChart3, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero: Background is full width, content is centered */}
      <section className="hero">
        <div className="container">
          <h1>Sell Smarter, Scale Faster</h1>
          <p>
            The ultimate B2B operating system. Manage clients, track orders,
            and automate payments with total financial security.
          </p>
          <Link to="/products">
            <button className="btn-primary">Explore Dashboard</button>
          </Link>
        </div>
      </section>

      {/* Features: Background is white, content is centered */}
      <section className="features-section">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose SmartShop?</h2>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="icon-wrapper"><Zap size={32} /></div>
              <h3>Fast Billing</h3>
              <p>Automated calculations and instant invoices.</p>
            </div>

            <div className="feature-card">
              <div className="icon-wrapper"><ShieldCheck size={32} /></div>
              <h3>Secure Data</h3>
              <p>Immutable financial history for 100% traceability.</p>
            </div>

            <div className="feature-card">
              <div className="icon-wrapper"><BarChart3 size={32} /></div>
              <h3>Smart Analytics</h3>
              <p>Real-time reporting and client tier tracking.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;