import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = ({ children, title, subtitle }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const role = user?.role;

    const menuItems = {
        ADMIN: [
            { name: 'Dashboard', path: '/admin', icon: '▦' },
            { name: 'All Users', path: '/admin/users', icon: '♙' },
            { name: 'All Stores', path: '/admin/stores', icon: '▣' },
            { name: 'Change Password', path: '/change-password', icon: '🔐' }
        ],

        USER: [
            { name: 'Explore Stores', path: '/user', icon: '▦' },
            { name: 'My Ratings', path: '/user/ratings', icon: '★' }
        ],

        OWNER: [
            { name: 'Dashboard', path: '/owner', icon: '▦' },
            { name: 'Customer Ratings', path: '/owner/ratings', icon: '★' }
        ]
    };

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <div className="app-layout">

            <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>

                <div className="sidebar-brand">
                    <div className="brand-icon">R</div>
                    <span>StoreVista</span>
                </div>

                <div className="sidebar-label">
                    MAIN MENU
                </div>

                <nav className="sidebar-nav">

                    {menuItems[role]?.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                `nav-item ${isActive ? 'active' : ''}`
                            }
                        >
                            <span className="nav-icon">
                                {item.icon}
                            </span>

                            {item.name}
                        </NavLink>
                    ))}

                </nav>

                <div className="sidebar-bottom">

                    <div className="sidebar-label">
                        ACCOUNT
                    </div>

                    <button
                        type="button"
                        className="nav-item logout-btn"
                        onClick={handleLogout}
                    >
                        <span className="nav-icon">↪</span>
                        Logout
                    </button>

                </div>

            </aside>

            <div className="main-area">

                <header className="top-navbar">

                    <button
                        type="button"
                        className="menu-toggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        ☰
                    </button>

                    <div className="topbar-right">

                        <div className="user-avatar">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>

                        <div className="user-info">
                            <strong>{user?.name}</strong>
                            <span>{role}</span>
                        </div>

                    </div>

                </header>

                <main className="main-content">

                    <div className="page-heading">
                        <div>
                            <h1>{title}</h1>
                            <p>{subtitle}</p>
                        </div>
                    </div>

                    {children}

                </main>

            </div>

        </div>
    );
};

export default DashboardLayout;