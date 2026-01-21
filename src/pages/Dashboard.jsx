import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { generateChecklist, checklistTemplates } from '../data/checklistTemplates'
import { mockVendors } from '../data/mockVendors'
import './Dashboard.css'

const budgetBreakdown = {
    wedding: [
        { category: 'Venue', percentage: 25, emoji: '🏛️' },
        { category: 'Catering', percentage: 20, emoji: '🍽️' },
        { category: 'Decoration', percentage: 15, emoji: '🎨' },
        { category: 'Photography', percentage: 12, emoji: '📸' },
        { category: 'Attire & Jewelry', percentage: 10, emoji: '👗' },
        { category: 'Entertainment', percentage: 8, emoji: '🎵' },
        { category: 'Invitations', percentage: 5, emoji: '💌' },
        { category: 'Others', percentage: 5, emoji: '📦' },
    ],
    birthday: [
        { category: 'Venue', percentage: 20, emoji: '🏠' },
        { category: 'Decoration', percentage: 25, emoji: '🎈' },
        { category: 'Cake & Food', percentage: 25, emoji: '🎂' },
        { category: 'Entertainment', percentage: 15, emoji: '🎮' },
        { category: 'Return Gifts', percentage: 10, emoji: '🎁' },
        { category: 'Others', percentage: 5, emoji: '📦' },
    ],
    baby_shower: [
        { category: 'Venue', percentage: 15, emoji: '🏠' },
        { category: 'Decoration', percentage: 30, emoji: '🎈' },
        { category: 'Food & Cake', percentage: 25, emoji: '🍰' },
        { category: 'Games & Activities', percentage: 15, emoji: '🎯' },
        { category: 'Party Favors', percentage: 10, emoji: '🎁' },
        { category: 'Others', percentage: 5, emoji: '📦' },
    ]
}

const budgetRangeValues = {
    '10k_25k': { min: 10000, max: 25000, avg: 17500 },
    '25k_50k': { min: 25000, max: 50000, avg: 37500 },
    '50k_1l': { min: 50000, max: 100000, avg: 75000 },
    '1l_3l': { min: 100000, max: 300000, avg: 200000 },
    '3l_plus': { min: 300000, max: 1000000, avg: 500000 },
    'not_decided': { min: 50000, max: 100000, avg: 75000 },
}

function Dashboard() {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [checklist, setChecklist] = useState([])
    const [activeTab, setActiveTab] = useState('overview')

    useEffect(() => {
        const storedUser = localStorage.getItem('celebrationos_user')
        if (storedUser) {
            const userData = JSON.parse(storedUser)
            setUser(userData)

            // Generate checklist
            const generatedChecklist = generateChecklist(
                userData.preferences.event_type,
                userData.preferences.event_date,
                userData.preferences.services_required
            )
            setChecklist(generatedChecklist)
        } else {
            // Redirect to onboarding if no user
            navigate('/onboarding')
        }
    }, [navigate])

    const toggleTaskStatus = (taskId) => {
        setChecklist(prev => prev.map(task => {
            if (task.id === taskId) {
                const newStatus = task.status === 'pending' ? 'in_progress' :
                    task.status === 'in_progress' ? 'done' : 'pending'
                return { ...task, status: newStatus }
            }
            return task
        }))
    }

    if (!user) {
        return (
            <div className="loading-screen">
                <div className="spinner"></div>
                <p>Loading your dashboard...</p>
            </div>
        )
    }

    const { preferences } = user
    const eventTemplate = checklistTemplates[preferences.event_type]
    const budget = budgetRangeValues[preferences.budget_range] || budgetRangeValues['not_decided']
    const breakdown = budgetBreakdown[preferences.event_type] || budgetBreakdown.birthday

    const completedTasks = checklist.filter(t => t.status === 'done').length
    const totalTasks = checklist.length
    const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

    const recommendedVendors = mockVendors
        .filter(v => v.city === preferences.city || preferences.city === '')
        .slice(0, 4)

    return (
        <div className="dashboard-page">
            {/* Sidebar */}
            <aside className="dashboard-sidebar glass">
                <Link to="/" className="logo">
                    <span className="logo-icon">🎉</span>
                    <span className="logo-text">Celebration<span className="text-gradient">OS</span></span>
                </Link>

                <nav className="sidebar-nav">
                    <button
                        className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('overview')}
                    >
                        <span>📊</span> Overview
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'checklist' ? 'active' : ''}`}
                        onClick={() => setActiveTab('checklist')}
                    >
                        <span>✅</span> Checklist
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'budget' ? 'active' : ''}`}
                        onClick={() => setActiveTab('budget')}
                    >
                        <span>💰</span> Budget
                    </button>
                    <Link to="/vendors" className="nav-item">
                        <span>🏪</span> Vendors
                    </Link>
                    <button className="nav-item">
                        <span>💌</span> Invitations
                    </button>
                    <button className="nav-item">
                        <span>📸</span> Memories
                    </button>
                </nav>

                <div className="sidebar-footer">
                    <div className="user-info">
                        <div className="avatar">
                            {user.phone?.slice(-2) || 'U'}
                        </div>
                        <div>
                            <p className="user-phone">+91 {user.phone}</p>
                            <p className="user-plan">Free Plan</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                {/* Header */}
                <header className="dashboard-header">
                    <div className="header-left">
                        <h1>
                            {eventTemplate?.emoji} {eventTemplate?.name || 'Your Event'}
                        </h1>
                        <p className="event-meta">
                            {preferences.city && <span>📍 {preferences.city}</span>}
                            {preferences.event_date && (
                                <span>📅 {new Date(preferences.event_date).toLocaleDateString('en-IN', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}</span>
                            )}
                        </p>
                    </div>
                    <div className="header-actions">
                        <Link to="/vendors" className="btn btn-primary">
                            Find Vendors →
                        </Link>
                    </div>
                </header>

                {/* Content based on active tab */}
                {activeTab === 'overview' && (
                    <div className="dashboard-content">
                        {/* Stats Row */}
                        <div className="stats-row">
                            <div className="stat-card">
                                <div className="stat-icon">✅</div>
                                <div className="stat-info">
                                    <span className="stat-value">{completedTasks}/{totalTasks}</span>
                                    <span className="stat-label">Tasks Done</span>
                                </div>
                                <div className="stat-progress">
                                    <div className="progress-bar">
                                        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
                                    </div>
                                    <span className="progress-text">{progressPercent}%</span>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon">💰</div>
                                <div className="stat-info">
                                    <span className="stat-value">₹{(budget.avg / 1000).toFixed(0)}K</span>
                                    <span className="stat-label">Est. Budget</span>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon">🏪</div>
                                <div className="stat-info">
                                    <span className="stat-value">{preferences.services_required?.length || 0}</span>
                                    <span className="stat-label">Services Needed</span>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon">👥</div>
                                <div className="stat-info">
                                    <span className="stat-value">{preferences.guest_range?.replace('_', '-') || '-'}</span>
                                    <span className="stat-label">Guests Expected</span>
                                </div>
                            </div>
                        </div>

                        {/* Two Column Layout */}
                        <div className="dashboard-grid">
                            {/* Upcoming Tasks */}
                            <section className="dashboard-section">
                                <div className="section-header">
                                    <h2>📋 Upcoming Tasks</h2>
                                    <button className="btn btn-ghost btn-sm" onClick={() => setActiveTab('checklist')}>
                                        View All →
                                    </button>
                                </div>
                                <div className="tasks-list">
                                    {checklist
                                        .filter(t => t.status !== 'done')
                                        .slice(0, 5)
                                        .map(task => (
                                            <div key={task.id} className="task-item">
                                                <div
                                                    className={`task-checkbox ${task.status}`}
                                                    onClick={() => toggleTaskStatus(task.id)}
                                                >
                                                    {task.status === 'done' && '✓'}
                                                    {task.status === 'in_progress' && '◐'}
                                                </div>
                                                <div className="task-content">
                                                    <p className="task-name">{task.name}</p>
                                                    <div className="task-meta">
                                                        <span className="task-category">{task.category}</span>
                                                        <span className="task-due">Due: {new Date(task.due_date).toLocaleDateString('en-IN')}</span>
                                                    </div>
                                                </div>
                                                <span className={`task-priority priority-${task.priority}`}>
                                                    {task.priority}
                                                </span>
                                            </div>
                                        ))}
                                </div>
                            </section>

                            {/* Budget Overview */}
                            <section className="dashboard-section">
                                <div className="section-header">
                                    <h2>💰 Budget Breakdown</h2>
                                    <button className="btn btn-ghost btn-sm" onClick={() => setActiveTab('budget')}>
                                        Details →
                                    </button>
                                </div>
                                <div className="budget-overview">
                                    <div className="budget-total">
                                        <span className="budget-label">Estimated Total</span>
                                        <span className="budget-amount text-gradient">
                                            ₹{budget.min.toLocaleString()} - ₹{budget.max.toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="budget-bars">
                                        {breakdown.slice(0, 5).map((item, index) => (
                                            <div key={index} className="budget-bar-item">
                                                <div className="budget-bar-header">
                                                    <span>{item.emoji} {item.category}</span>
                                                    <span>₹{Math.round(budget.avg * item.percentage / 100).toLocaleString()}</span>
                                                </div>
                                                <div className="budget-bar">
                                                    <div
                                                        className="budget-bar-fill"
                                                        style={{
                                                            width: `${item.percentage}%`,
                                                            animationDelay: `${index * 0.1}s`
                                                        }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Recommended Vendors */}
                        <section className="dashboard-section vendors-section">
                            <div className="section-header">
                                <h2>⭐ Recommended Vendors</h2>
                                <Link to="/vendors" className="btn btn-ghost btn-sm">
                                    Browse All →
                                </Link>
                            </div>
                            <div className="vendors-grid">
                                {recommendedVendors.map(vendor => (
                                    <Link key={vendor.id} to={`/vendor/${vendor.id}`} className="vendor-card-mini">
                                        <div className="vendor-image" style={{ backgroundImage: `url(${vendor.cover_image})` }}>
                                            {vendor.badges.length > 0 && (
                                                <span className="vendor-badge">{vendor.badges[0]}</span>
                                            )}
                                        </div>
                                        <div className="vendor-info">
                                            <h3>{vendor.brand_name}</h3>
                                            <p className="vendor-category">{vendor.category}</p>
                                            <div className="vendor-meta">
                                                <span className="vendor-rating">⭐ {vendor.rating}</span>
                                                <span className="vendor-price">{vendor.price_range}</span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    </div>
                )}

                {activeTab === 'checklist' && (
                    <div className="dashboard-content">
                        <div className="checklist-header">
                            <h2>Complete Checklist</h2>
                            <div className="checklist-progress">
                                <span>{completedTasks} of {totalTasks} completed</span>
                                <div className="progress-bar">
                                    <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
                                </div>
                            </div>
                        </div>

                        <div className="checklist-full">
                            {Object.entries(
                                checklist.reduce((acc, task) => {
                                    if (!acc[task.category]) acc[task.category] = []
                                    acc[task.category].push(task)
                                    return acc
                                }, {})
                            ).map(([category, tasks]) => (
                                <div key={category} className="checklist-category">
                                    <h3>{category}</h3>
                                    <div className="tasks-list">
                                        {tasks.map(task => (
                                            <div key={task.id} className={`task-item ${task.status}`}>
                                                <div
                                                    className={`task-checkbox ${task.status}`}
                                                    onClick={() => toggleTaskStatus(task.id)}
                                                >
                                                    {task.status === 'done' && '✓'}
                                                    {task.status === 'in_progress' && '◐'}
                                                </div>
                                                <div className="task-content">
                                                    <p className="task-name">{task.name}</p>
                                                    <div className="task-meta">
                                                        <span className="task-due">📅 {new Date(task.due_date).toLocaleDateString('en-IN')}</span>
                                                    </div>
                                                </div>
                                                <span className={`task-priority priority-${task.priority}`}>
                                                    {task.priority}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'budget' && (
                    <div className="dashboard-content">
                        <div className="budget-page">
                            <div className="budget-summary card-glass">
                                <h2>💰 Your Budget Plan</h2>
                                <div className="budget-total-large">
                                    <span className="label">Recommended Budget</span>
                                    <span className="amount text-gradient">
                                        ₹{budget.avg.toLocaleString()}
                                    </span>
                                    <span className="range">
                                        Range: ₹{budget.min.toLocaleString()} - ₹{budget.max.toLocaleString()}
                                    </span>
                                </div>
                            </div>

                            <div className="budget-breakdown-full">
                                <h3>Category-wise Breakdown</h3>
                                <div className="breakdown-grid">
                                    {breakdown.map((item, index) => (
                                        <div key={index} className="breakdown-card">
                                            <div className="breakdown-icon">{item.emoji}</div>
                                            <div className="breakdown-info">
                                                <h4>{item.category}</h4>
                                                <p className="breakdown-amount">
                                                    ₹{Math.round(budget.avg * item.percentage / 100).toLocaleString()}
                                                </p>
                                                <p className="breakdown-percent">{item.percentage}% of budget</p>
                                            </div>
                                            <div className="breakdown-bar">
                                                <div
                                                    className="breakdown-bar-fill"
                                                    style={{ height: `${item.percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}

export default Dashboard
