import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../state/AuthContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import {
    Package,
    Users,
    ShoppingCart,
    TrendingUp,
    PlusCircle,
    UserPlus,
    FileText
} from 'lucide-react';
import './DashboardPage.css';

export default function DashboardPage() {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Mock statistics (will be replaced with API calls later)
    const stats = [
        { title: 'Total Products', value: '124', icon: <Package size={24} />, color: 'var(--primary)' },
        { title: 'Total Clients', value: '48', icon: <Users size={24} />, color: 'var(--success)' },
        { title: 'Pending Orders', value: '12', icon: <ShoppingCart size={24} />, color: 'var(--warning)' },
        { title: 'Total Revenue', value: '45,280 DH', icon: <TrendingUp size={24} />, color: 'var(--info)' },
    ];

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
                            <Button variant="secondary" onClick={() => navigate('/clients/new')}>
                                <UserPlus size={18} /> New Client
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
                <Card title="Recent Activity" className="activity-card">
                    <div className="empty-state">
                        <FileText size={48} />
                        <p>No recent activity found. Start by creating an order!</p>
                        <Button variant="ghost" onClick={() => navigate('/orders/new')}>Create First Order</Button>
                    </div>
                </Card>

                <Card title="Shortcuts" className="shortcuts-card">
                    <ul className="shortcuts-list">
                        <li onClick={() => navigate('/products')}>View Product Catalog</li>
                        <li onClick={() => navigate('/clients')}>Manage Clients</li>
                        <li onClick={() => navigate('/orders')}>Track Orders</li>
                        {user?.role === 'ADMIN' && <li onClick={() => navigate('/reports')}>Financial Reports</li>}
                    </ul>
                </Card>
            </div>
        </div>
    );
}
