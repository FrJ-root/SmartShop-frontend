import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { orderService } from '../../../services/orderService';
import { paymentService } from '../../../services/paymentService';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import { ArrowLeft, User, Calendar, CreditCard, DollarSign, Package, CheckCircle, XCircle, Clock } from 'lucide-react';
import './OrderDetailsPage.css';

export default function OrderDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [paymentAmount, setPaymentAmount] = useState('');
    const [paymentType, setPaymentType] = useState('ESPÈCES');
    const [addingPayment, setAddingPayment] = useState(false);

    useEffect(() => {
        loadOrderData();
    }, [id]);

    const loadOrderData = async () => {
        try {
            setLoading(true);
            const [orderRes, paymentsRes] = await Promise.all([
                orderService.getById(id),
                paymentService.getPaymentsByOrder(id)
            ]);
            setOrder(orderRes.data);
            setPayments(paymentsRes.data);
        } catch (err) {
            console.error('Failed to load order details', err);
            setError('Failed to load order details. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (newStatus) => {
        if (!window.confirm(`Are you sure you want to mark this order as ${newStatus}?`)) return;

        try {
            await orderService.updateStatus(id, newStatus);
            loadOrderData(); // Reload to reflect changes
        } catch (err) {
            console.error('Failed to update status', err);
            alert('Failed to update order status.');
        }
    };

    const handleAddPayment = async (e) => {
        e.preventDefault();
        if (!paymentAmount || Number(paymentAmount) <= 0) return;

        try {
            setAddingPayment(true);
            const paymentData = {
                orderId: id,
                amount: Number(paymentAmount),
                paymentType: paymentType
            };
            await paymentService.recordPayment(paymentData);
            setPaymentAmount('');
            loadOrderData(); // Reload to see new payment and updated remaining amount
        } catch (err) {
            console.error('Failed to add payment', err);
            alert('Failed to record payment. Please try again.');
        } finally {
            setAddingPayment(false);
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'CONFIRMED': return <CheckCircle size={20} className="text-success" />;
            case 'CANCELED':
            case 'REJECTED': return <XCircle size={20} className="text-danger" />;
            default: return <Clock size={20} className="text-warning" />;
        }
    };

    if (loading) return <div className="loading-container">Loading order details...</div>;
    if (error) return <div className="error-alert">{error}</div>;
    if (!order) return <div className="error-alert">Order not found</div>;

    return (
        <div className="order-details-page">
            <div className="page-header">
                <div>
                    <h1>Order #{order.id}</h1>
                    <div className="status-display">
                        {getStatusIcon(order.status)}
                        <span className={`status-text ${order.status.toLowerCase()}`}>{order.status}</span>
                    </div>
                </div>
                <Button variant="ghost" onClick={() => navigate('/orders')}>
                    <ArrowLeft size={18} /> Back to Orders
                </Button>
            </div>

            <div className="details-grid">
                <div className="details-main">
                    <Card title="Order Items" icon={<Package size={20} />}>
                        <div className="table-responsive">
                            <table className="items-table">
                                <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th className="text-right">Price</th>
                                        <th className="text-right">Qty</th>
                                        <th className="text-right">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {order.orderLines?.map((line, index) => (
                                        <tr key={index}>
                                            <td>{line.productName || 'Product ID: ' + line.productId}</td>
                                            <td className="text-right">{line.price?.toFixed(2)} DH</td>
                                            <td className="text-right">{line.quantity}</td>
                                            <td className="text-right">{(line.price * line.quantity).toFixed(2)} DH</td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <td colSpan="3" className="text-right font-bold">Total TTC:</td>
                                        <td className="text-right font-bold">{order.totalTTC?.toFixed(2)} DH</td>
                                    </tr>
                                    <tr>
                                        <td colSpan="3" className="text-right text-success">Paid:</td>
                                        <td className="text-right text-success">{order.amountPaid?.toFixed(2)} DH</td>
                                    </tr>
                                    <tr>
                                        <td colSpan="3" className="text-right text-danger">Remaining:</td>
                                        <td className="text-right text-danger">{order.amountRemaining?.toFixed(2)} DH</td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </Card>

                    <Card title="Payment History" icon={<CreditCard size={20} />}>
                        {payments.length === 0 ? (
                            <p className="text-muted">No payments recorded yet.</p>
                        ) : (
                            <table className="items-table">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Method</th>
                                        <th className="text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {payments.map((payment) => (
                                        <tr key={payment.id}>
                                            <td>{new Date(payment.paymentDate).toLocaleDateString()}</td>
                                            <td>{payment.paymentType}</td>
                                            <td className="text-right">{payment.amount?.toFixed(2)} DH</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </Card>
                </div>

                <div className="details-sidebar">
                    <Card title="Customer Info" icon={<User size={20} />}>
                        <div className="info-row">
                            <span className="label">Name:</span>
                            <span className="value">
                                {order.clientId ? (
                                    <Link to={`/clients/${order.clientId}`} className="text-primary hover:underline">
                                        {order.clientName || 'Unknown Client'}
                                    </Link>
                                ) : (
                                    order.clientName || 'Unknown Client'
                                )}
                            </span>
                        </div>
                        <div className="info-row">
                            <span className="label">Date:</span>
                            <span className="value">{new Date(order.createdAt).toLocaleDateString()}</span>
                        </div>
                    </Card>

                    <Card title="Actions" icon={<DollarSign size={20} />}>
                        <div className="action-section">
                            <h3>Update Status</h3>
                            <div className="status-buttons">
                                {order.status === 'PENDING' && (
                                    <>
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            onClick={() => handleStatusUpdate('CONFIRMED')}
                                        >
                                            Confirm
                                        </Button>
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={() => handleStatusUpdate('REJECTED')}
                                        >
                                            Reject
                                        </Button>
                                    </>
                                )}
                                {order.status === 'CONFIRMED' && (
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        onClick={() => handleStatusUpdate('CANCELED')}
                                    >
                                        Cancel Order
                                    </Button>
                                )}
                                {['CANCELED', 'REJECTED'].includes(order.status) && (
                                    <p className="text-muted text-sm">No actions available for {order.status} orders.</p>
                                )}
                            </div>
                        </div>

                        {order.amountRemaining > 0 && order.status !== 'CANCELED' && order.status !== 'REJECTED' && (
                            <div className="action-section">
                                <h3>Add Payment</h3>
                                <form onSubmit={handleAddPayment}>
                                    <div className="payment-input-group">
                                        <input
                                            type="number"
                                            placeholder="Amount"
                                            value={paymentAmount}
                                            onChange={(e) => setPaymentAmount(e.target.value)}
                                            max={order.amountRemaining}
                                            min="0.01"
                                            step="0.01"
                                            required
                                            className="payment-input"
                                        />
                                        <select
                                            value={paymentType}
                                            onChange={(e) => setPaymentType(e.target.value)}
                                            className="payment-select"
                                        >
                                            <option value="ESPÈCES">Cash</option>
                                            <option value="CHÈQUE">Check</option>
                                            <option value="VIREMENT">Transfer</option>
                                        </select>
                                    </div>
                                    <Button
                                        type="submit"
                                        variant="primary"
                                        size="sm"
                                        fullWidth
                                        disabled={addingPayment}
                                    >
                                        {addingPayment ? 'Recording...' : 'Record Payment'}
                                    </Button>
                                </form>
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
}
