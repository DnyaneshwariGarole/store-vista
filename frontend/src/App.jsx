import React from 'react';
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import OwnerDashboard from './pages/OwnerDashboard';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import UserRatings from './pages/UserRatings';
import AdminUsers from './pages/AdminUsers';
import AdminStores from './pages/AdminStores';
import OwnerRatings from './pages/OwnerRatings';
import ChangePassword from './pages/ChangePassword';

const App = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>

                    <Route path="/" element={<Navigate to="/login" replace />} />

                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />

                    {/* Admin Routes */}
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute allowedRoles={['ADMIN']}>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
    path="/admin/users"
    element={
        <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminUsers />
        </ProtectedRoute>
    }
/>

<Route
    path="/change-password"
    element={
        <ProtectedRoute allowedRoles={['ADMIN', 'USER', 'OWNER']}>
            <ChangePassword />
        </ProtectedRoute>
    }
/>

                    <Route
    path="/admin/stores"
    element={
        <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminStores />
        </ProtectedRoute>
    }
/>

                    {/* Normal User Routes */}
                    <Route
                        path="/user"
                        element={
                            <ProtectedRoute allowedRoles={['USER']}>
                                <UserDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
    path="/user/ratings"
    element={
        <ProtectedRoute allowedRoles={['USER']}>
            <UserRatings />
        </ProtectedRoute>
    }
/>

                    {/* Store Owner Routes */}
                    <Route
                        path="/owner"
                        element={
                            <ProtectedRoute allowedRoles={['OWNER']}>
                                <OwnerDashboard />
                            </ProtectedRoute>
                        }
                    />

                   <Route
    path="/owner/ratings"
    element={
        <ProtectedRoute allowedRoles={['OWNER']}>
            <OwnerRatings />
        </ProtectedRoute>
    }
/>

                    {/* Invalid Routes */}
                    <Route path="*" element={<Navigate to="/login" replace />} />

                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
};

export default App;