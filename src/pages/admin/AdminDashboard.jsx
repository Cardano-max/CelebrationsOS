import { useState } from 'react'
import { Link } from 'react-router-dom'
import { mockVendors } from '../../data/mockVendors'
import './AdminDashboard.css'

const mockUsers = [
    { id: 1, phone: '9876543210', event: 'Wedding', city: 'Mumbai', date: '2024-03-15', status: 'active' },
    { id: 2, phone: '9876543211', event: 'Birthday', city: 'Delhi', date: '2024-02-28', status: 'active' },
    { id: 3, phone: '9876543212', event: 'Baby Shower', city: 'Bangalore', date: '2024-03-01', status: 'active' },
    { id: 4, phone: '9876543213', event: 'Wedding', city: 'Jaipur', date: '2024-04-20', status: 'pending' },
    { id: 5, phone: '9876543214', event: 'Anniversary', city: 'Pune', date: '2024-03-10', status: 'active' },
]

const mockLeads = [
    { id: 1, user: '9876543210', vendor: 'Royal Decorators', status: 'new', created: '2024-01-20' },
    { id: 2, user: '9876543211', vendor: 'Click Perfect Studios', status: 'contacted', created: '2024-01-19' },
    { id: 3, user: '9876543212', vendor: 'Balloon Magic', status: 'converted', created: '2024-01-18' },
    { id: 4, user: '9876543213', vendor: 'Shahi Catering', status: 'new', created: '2024-01-20' },
    { id: 5, user: '9876543214', vendor: 'DJ Beats Entertainment', status: 'lost', created: '2024-01-17' },
]

const metrics = [
    { label: 'Total Users', value: '10,234', change: '+12%', icon: '👥', trend: 'up' },
    { label: 'Active Vendors', value: '5,678', change: '+8%', icon: '🏪', trend: 'up' },
    { label: 'Leads Today', value: '342', change: '+25%', icon: '📩', trend: 'up' },
    { label: 'Revenue (MTD)', value: '₹4.5L', change: '+18%', icon: '💰', trend: 'up' },
    { label: 'Conversion Rate', value: '32%', change: '+5%', icon: '📈', trend: 'up' },
    { label: 'Avg Response Time', value: '8 min', change: '-15%', icon: '⏱️', trend: 'down' },
]

const recentActivity = [
    { type: 'user', action: 'New user registered', time: '2 min ago', detail: 'Mumbai - Wedding' },
    { type: 'vendor', action: 'Vendor approved', time: '5 min ago', detail: 'ABC Decorators' },
    { type: 'lead', action: 'Lead converted', time: '12 min ago', detail: 'Photography booking' },
    { type: 'payment', action: 'Payment received', time: '25 min ago', detail: '₹25,000' },
    { type: 'user', action: 'New enquiry', time: '30 min ago', detail: 'Birthday - Delhi' },
]

function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('overview')
    const [vendorFilter, setVendorFilter] = useState('all')

    return (
        <div className="admin-page">
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="admin-logo">
                    <span>🎉</span>
                    <span>Celebration<span className="text-gradient">OS</span></span>
                    <span className="admin-badge">Admin</span>
                </div>

                <nav className="admin-nav">
                    <button
                        className={`admin-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('overview')}
                    >
                        <span>📊</span> Overview
                    </button>
                    <button
                        className={`admin-nav-item ${activeTab === 'vendors' ? 'active' : ''}`}
                        onClick={() => setActiveTab('vendors')}
                    >
                        <span>🏪</span> Vendors
                    </button>
                    <button
                        className={`admin-nav-item ${activeTab === 'users' ? 'active' : ''}`}
                        onClick={() => setActiveTab('users')}
                    >
                        <span>👥</span> Users
                    </button>
                    <button
                        className={`admin-nav-item ${activeTab === 'leads' ? 'active' : ''}`}
                        onClick={() => setActiveTab('leads')}
                    >
                        <span>📩</span> Leads
                    </button>
                    <button className="admin-nav-item">
                        <span>💳</span> Payments
                    </button>
                    <button className="admin-nav-item">
                        <span>📦</span> Products
                    </button>
                    <button className="admin-nav-item">
                        <span>⚙️</span> Settings
                    </button>
                </nav>

                <div className="admin-footer">
                    <Link to="/" className="btn btn-ghost full-width">
                        ← Back to Site
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="admin-main">
                <header className="admin-header">
                    <div>
                        <h1>Admin Dashboard</h1>
                        <p>Welcome back! Here's what's happening today.</p>
                    </div>
                    <div className="admin-header-actions">
                        <button className="btn btn-secondary">🔔 Notifications</button>
                        <button className="btn btn-primary">+ Add Vendor</button>
                    </div>
                </header>

                {activeTab === 'overview' && (
                    <div className="admin-content">
                        {/* Metrics Grid */}
                        <div className="metrics-grid">
                            {metrics.map((metric, i) => (
                                <div key={i} className="metric-card">
                                    <div className="metric-icon">{metric.icon}</div>
                                    <div className="metric-info">
                                        <span className="metric-value">{metric.value}</span>
                                        <span className="metric-label">{metric.label}</span>
                                    </div>
                                    <span className={`metric-change ${metric.trend}`}>
                                        {metric.change}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="admin-grid">
                            {/* Recent Activity */}
                            <section className="admin-section">
                                <h2>🕐 Recent Activity</h2>
                                <div className="activity-list">
                                    {recentActivity.map((item, i) => (
                                        <div key={i} className="activity-item">
                                            <div className={`activity-icon ${item.type}`}>
                                                {item.type === 'user' && '👤'}
                                                {item.type === 'vendor' && '🏪'}
                                                {item.type === 'lead' && '📩'}
                                                {item.type === 'payment' && '💰'}
                                            </div>
                                            <div className="activity-info">
                                                <p className="activity-action">{item.action}</p>
                                                <p className="activity-detail">{item.detail}</p>
                                            </div>
                                            <span className="activity-time">{item.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Quick Stats */}
                            <section className="admin-section">
                                <h2>📊 Today's Performance</h2>
                                <div className="performance-stats">
                                    <div className="perf-item">
                                        <span className="perf-label">New Registrations</span>
                                        <div className="perf-bar-container">
                                            <div className="perf-bar" style={{ width: '75%' }}></div>
                                        </div>
                                        <span className="perf-value">156 / 200</span>
                                    </div>
                                    <div className="perf-item">
                                        <span className="perf-label">Vendor Approvals</span>
                                        <div className="perf-bar-container">
                                            <div className="perf-bar" style={{ width: '60%' }}></div>
                                        </div>
                                        <span className="perf-value">12 / 20</span>
                                    </div>
                                    <div className="perf-item">
                                        <span className="perf-label">Leads Assigned</span>
                                        <div className="perf-bar-container">
                                            <div className="perf-bar" style={{ width: '90%' }}></div>
                                        </div>
                                        <span className="perf-value">342 / 380</span>
                                    </div>
                                    <div className="perf-item">
                                        <span className="perf-label">Bookings Confirmed</span>
                                        <div className="perf-bar-container">
                                            <div className="perf-bar" style={{ width: '45%' }}></div>
                                        </div>
                                        <span className="perf-value">67 / 150</span>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Top Vendors */}
                        <section className="admin-section full-width">
                            <div className="section-header-row">
                                <h2>⭐ Top Performing Vendors</h2>
                                <button className="btn btn-ghost btn-sm" onClick={() => setActiveTab('vendors')}>
                                    View All →
                                </button>
                            </div>
                            <div className="vendors-table-mini">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Vendor</th>
                                            <th>Category</th>
                                            <th>City</th>
                                            <th>Rating</th>
                                            <th>Leads (30d)</th>
                                            <th>Conversion</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {mockVendors.slice(0, 4).map(vendor => (
                                            <tr key={vendor.id}>
                                                <td>
                                                    <div className="vendor-cell">
                                                        <div className="vendor-thumb" style={{ backgroundImage: `url(${vendor.cover_image})` }}></div>
                                                        <span>{vendor.brand_name}</span>
                                                    </div>
                                                </td>
                                                <td>{vendor.category}</td>
                                                <td>{vendor.city}</td>
                                                <td>⭐ {vendor.rating}</td>
                                                <td>{Math.floor(Math.random() * 50) + 20}</td>
                                                <td className="conversion-cell">
                                                    <span className="conversion-badge">{Math.floor(Math.random() * 30) + 25}%</span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </div>
                )}

                {activeTab === 'vendors' && (
                    <div className="admin-content">
                        <div className="table-header">
                            <h2>🏪 Vendor Management</h2>
                            <div className="table-filters">
                                <select
                                    className="input filter-select"
                                    value={vendorFilter}
                                    onChange={(e) => setVendorFilter(e.target.value)}
                                >
                                    <option value="all">All Vendors</option>
                                    <option value="active">Active</option>
                                    <option value="pending">Pending Approval</option>
                                    <option value="suspended">Suspended</option>
                                </select>
                                <input type="text" className="input" placeholder="Search vendors..." />
                            </div>
                        </div>
                        <div className="data-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Vendor</th>
                                        <th>Category</th>
                                        <th>City</th>
                                        <th>Rating</th>
                                        <th>Verified</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockVendors.map(vendor => (
                                        <tr key={vendor.id}>
                                            <td>
                                                <div className="vendor-cell">
                                                    <div className="vendor-thumb" style={{ backgroundImage: `url(${vendor.cover_image})` }}></div>
                                                    <div>
                                                        <p className="vendor-name">{vendor.brand_name}</p>
                                                        <p className="vendor-sub">{vendor.experience.years_in_business} years exp</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{vendor.category}</td>
                                            <td>{vendor.city}</td>
                                            <td>⭐ {vendor.rating}</td>
                                            <td>
                                                <span className={`status-badge ${vendor.verification.gst_verified ? 'verified' : 'pending'}`}>
                                                    {vendor.verification.gst_verified ? '✓ Verified' : 'Pending'}
                                                </span>
                                            </td>
                                            <td>
                                                <span className="status-badge active">Active</span>
                                            </td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button className="btn btn-ghost btn-sm">View</button>
                                                    <button className="btn btn-ghost btn-sm">Edit</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'users' && (
                    <div className="admin-content">
                        <div className="table-header">
                            <h2>👥 User Management</h2>
                            <input type="text" className="input" placeholder="Search users..." />
                        </div>
                        <div className="data-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Phone</th>
                                        <th>Event Type</th>
                                        <th>City</th>
                                        <th>Event Date</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockUsers.map(user => (
                                        <tr key={user.id}>
                                            <td>+91 {user.phone}</td>
                                            <td>{user.event}</td>
                                            <td>{user.city}</td>
                                            <td>{user.date}</td>
                                            <td>
                                                <span className={`status-badge ${user.status}`}>
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td>
                                                <button className="btn btn-ghost btn-sm">View Details</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'leads' && (
                    <div className="admin-content">
                        <div className="table-header">
                            <h2>📩 Lead Management</h2>
                            <div className="table-filters">
                                <select className="input filter-select">
                                    <option value="all">All Leads</option>
                                    <option value="new">New</option>
                                    <option value="contacted">Contacted</option>
                                    <option value="converted">Converted</option>
                                    <option value="lost">Lost</option>
                                </select>
                            </div>
                        </div>
                        <div className="data-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Lead ID</th>
                                        <th>User</th>
                                        <th>Vendor</th>
                                        <th>Status</th>
                                        <th>Created</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockLeads.map(lead => (
                                        <tr key={lead.id}>
                                            <td>#{lead.id.toString().padStart(5, '0')}</td>
                                            <td>+91 {lead.user}</td>
                                            <td>{lead.vendor}</td>
                                            <td>
                                                <span className={`status-badge ${lead.status}`}>
                                                    {lead.status}
                                                </span>
                                            </td>
                                            <td>{lead.created}</td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button className="btn btn-ghost btn-sm">View</button>
                                                    <button className="btn btn-ghost btn-sm">Reassign</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}

export default AdminDashboard
