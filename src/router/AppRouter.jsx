import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../state/AuthContext';
import ProtectedRoute from '../components/common/ProtectedRoute';

// Layouts
import PublicLayout from '../components/layout/PublicLayout';
import AdminLayout from '../components/layout/AdminLayout';

// Auth pages
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';

// Pages
import HomePage from '../pages/home/HomePage';
import DashboardPage from '../pages/home/DashboardPage';
import AboutPage from '../pages/public/AboutPage';
import ContactPage from '../pages/public/ContactPage';
import PublicProductListPage from '../pages/public/PublicProductListPage';
import ProfilePage from '../pages/admin/ProfilePage';
import AdminProductListPage from '../pages/admin/products/AdminProductListPage';
import ProductFormPage from '../pages/admin/products/ProductFormPage';
import AdminOrderListPage from '../pages/admin/orders/AdminOrderListPage';
import OrderDetailsPage from '../pages/admin/orders/OrderDetailsPage';
import AdminClientListPage from '../pages/admin/clients/AdminClientListPage';
import ClientDetailsPage from '../pages/admin/clients/ClientDetailsPage';

export default function AppRouter() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <div className="app-layout">
                    {/* The layouts now handle navigation rendering */}
                    <Routes>
                        {/* Public Routes with Navbar */}
                        <Route element={<PublicLayout />}>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/about" element={<AboutPage />} />
                            <Route path="/contact" element={<ContactPage />} />
                            <Route path="/public/products" element={<PublicProductListPage />} />
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/register" element={<RegisterPage />} />
                        </Route>

                        {/* Protected Admin Routes with Sidebar */}
                        <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
                            <Route path="/dashboard" element={<DashboardPage />} />
                            <Route path="/profile" element={<ProfilePage />} />
                            <Route path="/orders" element={
                                <div style={{ padding: '2rem' }}>
                                    <h1>Order Management</h1>
                                    <p>Order tracking coming soon.</p>
                                </div>
                            } />

                            {/* Admin-only Routes */}
                            <Route path="/products" element={
                                <ProtectedRoute adminOnly>
                                    <AdminProductListPage />
                                </ProtectedRoute>
                            } />
                            <Route path="/products/new" element={
                                <ProtectedRoute adminOnly>
                                    <ProductFormPage />
                                </ProtectedRoute>
                            } />
                            <Route path="/products/:id/edit" element={
                                <ProtectedRoute adminOnly>
                                    <ProductFormPage />
                                </ProtectedRoute>
                            } />
                            <Route path="/clients" element={
                                <ProtectedRoute adminOnly>
                                    <AdminClientListPage />
                                </ProtectedRoute>
                            } />
                        </Route>

                        {/* Fallback route */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </div>
            </AuthProvider>
        </BrowserRouter>
    );
}
