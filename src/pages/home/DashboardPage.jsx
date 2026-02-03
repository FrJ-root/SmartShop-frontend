import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../state/AuthContext';
import { productService } from '../../services/productService';
import { orderService } from '../../services/orderService';
import { clientService } from '../../services/clientService';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import {
    Package,
    Users,
    ShoppingCart,
    TrendingUp,
    PlusCircle,
    UserPlus,
    FileText,
    ArrowRight,
    Search
} from 'lucide-react';
import './DashboardPage.css';

export default function DashboardPage() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [stats, setStats] = useState([
        { title: 'Total Products', value: '...', icon: <Package size={24} />, color: 'var(--primary)' },
        { title: 'Total Clients', value: '...', icon: <Users size={24} />, color: 'var(--success)' },
        { title: 'Pending Orders', value: '...', icon: <ShoppingCart size={24} />, color: 'var(--warning)' },
        { title: 'Total Revenue', value: '...', icon: <TrendingUp size={24} />, color: 'var(--info)' },
    ]);

    const [recentProducts, setRecentProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        setLoading(true);

        // Fetch products
        try {
            const productsRes = await productService.getAll(0, 5);
            const productsData = productsRes.data;
            setRecentProducts(productsData.content || []);
            setStats(prev => prev.map(s =>
                s.title === 'Total Products' ? { ...s, value: productsData.totalElements?.toString() || '0' } : s
            ));
        } catch (err) {
            console.error('Failed to load products for dashboard', err);
        }

        // Fetch orders
        try {
            const ordersRes = await orderService.getAll();
            const ordersData = ordersRes.data;
            const pendingOrders = ordersData.filter(o => o.status === 'PENDING').length;
            const totalRevenue = ordersData.reduce((sum, o) => sum + (o.totalTTC || 0), 0);

            setStats(prev => prev.map(s => {
                if (s.title === 'Pending Orders') return { ...s, value: pendingOrders.toString() };
                if (s.title === 'Total Revenue') return { ...s, value: `${totalRevenue.toLocaleString()} DH` };
                return s;
            }));
        } catch (err) {
            console.error('Failed to load orders for dashboard', err);
        }

        // Fetch client count
        try {
            const clientCount = await clientService.getCount();
            setStats(prev => prev.map(s =>
                s.title === 'Total Clients' ? { ...s, value: clientCount.toString() } : s
            ));
        } catch (err) {
            console.error('Failed to load client count for dashboard', err);
        }

        setLoading(false);
    };

    return (
        <div className="dashboard-page">
            <header className="dashboard-header">
                <div className="welcome-section">
                    <h1>Welcome back, {user?.username || 'User'}!</h1>
                    <p>Here's what's happening in your shop today.</p>
                </div>
                <div className="quick-actions">
                    {user?.role === 'ADMIN' && (
                        <>
                            <Button variant="primary" onClick={() => navigate('/products/new')}>
                                <PlusCircle size={18} /> Add Product
                            </Button>
                        </>
                    )}
                    <Button variant="success" onClick={() => navigate('/orders/new')}>
                        <ShoppingCart size={18} /> New Order
                    </Button>
                </div>
            </header>

            <section className="stats-grid">
                {stats.map((stat, index) => (
                    <Card key={index} className="stat-card">
                        <div className="stat-icon" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                            {stat.icon}
                        </div>
                        <div className="stat-info">
                            <h3>{stat.title}</h3>
                            <p className="stat-value">{stat.value}</p>
                        </div>
                    </Card>
                ))}
            </section>

            <div className="dashboard-content">
                <Card title="Product Inventory (Recent)" className="activity-card">
                    {loading ? (
                        <div className="loader">Loading inventory...</div>
                    ) : recentProducts.length === 0 ? (
                        <div className="empty-state">
                            <Package size={48} />
                            <p>No products found in inventory.</p>
                            <Button variant="ghost" onClick={() => navigate('/products/new')}>Add Your First Product</Button>
                        </div>
                    ) : (
                        <div className="dashboard-table-wrapper">
                            <table className="dashboard-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentProducts.map(product => (
                                        <tr key={product.id}>
                                            <td>{product.name}</td>
                                            <td>{product.unitPriceHT?.toFixed(2)} DH</td>
                                            <td>{product.stockAvailable}</td>
                                            <td>
                                                <span className={`status-pill ${product.stockAvailable > 10 ? 'success' : product.stockAvailable > 0 ? 'warning' : 'danger'}`}>
                                                    {product.stockAvailable > 10 ? 'In Stock' : product.stockAvailable > 0 ? 'Low Stock' : 'Out of Stock'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <div className="card-footer-action">
                                <Button variant="ghost" size="sm" onClick={() => navigate('/products')}>
                                    View Full Inventory <ArrowRight size={16} />
                                </Button>
                            </div>
                        </div>
                    )}
                </Card>

                <div className="dashboard-side-col">
                    <Card title="Shortcuts" className="shortcuts-card">
                        <ul className="shortcuts-list">
                            <li onClick={() => navigate('/products')}>View Product Catalog</li>
                            <li onClick={() => navigate('/orders')}>Track Orders</li>
                            {user?.role === 'ADMIN' && <li onClick={() => navigate('/profile')}>Admin Settings</li>}
                        </ul>
                    </Card>

                    {user?.role === 'ADMIN' && (
                        <Card title="Search Order" className="search-order-card">
                            <div className="search-input-wrapper">
                                <Search size={18} />
                                <input type="text" placeholder="Order ID..." />
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}
