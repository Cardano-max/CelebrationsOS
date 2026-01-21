import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { mockVendors, vendorCategories } from '../data/mockVendors'
import './VendorMarketplace.css'

const cities = ['All Cities', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur']
const sortOptions = [
    { id: 'rating', label: 'Top Rated' },
    { id: 'price_low', label: 'Price: Low to High' },
    { id: 'price_high', label: 'Price: High to Low' },
    { id: 'experience', label: 'Most Experienced' },
]

function VendorMarketplace() {
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [selectedCity, setSelectedCity] = useState('All Cities')
    const [sortBy, setSortBy] = useState('rating')
    const [searchQuery, setSearchQuery] = useState('')

    const filteredVendors = useMemo(() => {
        let vendors = [...mockVendors]

        // Filter by category
        if (selectedCategory !== 'all') {
            vendors = vendors.filter(v => v.category === selectedCategory)
        }

        // Filter by city
        if (selectedCity !== 'All Cities') {
            vendors = vendors.filter(v => v.city === selectedCity)
        }

        // Filter by search
        if (searchQuery) {
            const query = searchQuery.toLowerCase()
            vendors = vendors.filter(v =>
                v.brand_name.toLowerCase().includes(query) ||
                v.category.toLowerCase().includes(query) ||
                v.city.toLowerCase().includes(query)
            )
        }

        // Sort
        switch (sortBy) {
            case 'rating':
                vendors.sort((a, b) => b.rating - a.rating)
                break
            case 'price_low':
                vendors.sort((a, b) => a.price_starting - b.price_starting)
                break
            case 'price_high':
                vendors.sort((a, b) => b.price_starting - a.price_starting)
                break
            case 'experience':
                vendors.sort((a, b) => b.experience.years_in_business - a.experience.years_in_business)
                break
            default:
                break
        }

        return vendors
    }, [selectedCategory, selectedCity, sortBy, searchQuery])

    return (
        <div className="marketplace-page">
            {/* Header */}
            <header className="marketplace-header glass">
                <div className="container">
                    <div className="header-content">
                        <Link to="/dashboard" className="back-link">
                            ← Back to Dashboard
                        </Link>
                        <h1>🏪 Vendor Marketplace</h1>
                        <p>Find verified, trusted vendors for your celebration</p>
                    </div>
                </div>
            </header>

            <div className="marketplace-content container">
                {/* Filters Sidebar */}
                <aside className="filters-sidebar">
                    {/* Search */}
                    <div className="filter-section">
                        <input
                            type="text"
                            className="input search-input"
                            placeholder="🔍 Search vendors..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Categories */}
                    <div className="filter-section">
                        <h3>Categories</h3>
                        <div className="category-list">
                            {vendorCategories.map(cat => (
                                <button
                                    key={cat.id}
                                    className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                                    onClick={() => setSelectedCategory(cat.id)}
                                >
                                    <span>{cat.emoji}</span>
                                    <span>{cat.name}</span>
                                    {selectedCategory === cat.id && <span className="check">✓</span>}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* City */}
                    <div className="filter-section">
                        <h3>City</h3>
                        <select
                            className="input city-select"
                            value={selectedCity}
                            onChange={(e) => setSelectedCity(e.target.value)}
                        >
                            {cities.map(city => (
                                <option key={city} value={city}>{city}</option>
                            ))}
                        </select>
                    </div>

                    {/* Sort */}
                    <div className="filter-section">
                        <h3>Sort By</h3>
                        <div className="sort-options">
                            {sortOptions.map(option => (
                                <button
                                    key={option.id}
                                    className={`sort-btn ${sortBy === option.id ? 'active' : ''}`}
                                    onClick={() => setSortBy(option.id)}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Vendors Grid */}
                <main className="vendors-main">
                    <div className="vendors-header">
                        <h2>{filteredVendors.length} Vendors Found</h2>
                        <div className="active-filters">
                            {selectedCategory !== 'all' && (
                                <span className="filter-tag">
                                    {vendorCategories.find(c => c.id === selectedCategory)?.name}
                                    <button onClick={() => setSelectedCategory('all')}>×</button>
                                </span>
                            )}
                            {selectedCity !== 'All Cities' && (
                                <span className="filter-tag">
                                    {selectedCity}
                                    <button onClick={() => setSelectedCity('All Cities')}>×</button>
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="vendors-grid">
                        {filteredVendors.map(vendor => (
                            <Link key={vendor.id} to={`/vendor/${vendor.id}`} className="vendor-card">
                                <div className="vendor-card-image">
                                    <img src={vendor.cover_image} alt={vendor.brand_name} />
                                    <div className="vendor-card-badges">
                                        {vendor.verification.gst_verified && (
                                            <span className="badge badge-verified">✓ GST Verified</span>
                                        )}
                                        {vendor.badges.slice(0, 1).map((badge, i) => (
                                            <span key={i} className="badge badge-gold">{badge}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="vendor-card-content">
                                    <div className="vendor-card-top">
                                        <h3>{vendor.brand_name}</h3>
                                        <span className="vendor-rating">
                                            ⭐ {vendor.rating}
                                            <span className="reviews-count">({vendor.reviews_count})</span>
                                        </span>
                                    </div>
                                    <p className="vendor-card-category">{vendor.category}</p>
                                    <p className="vendor-card-location">📍 {vendor.city}, {vendor.area}</p>

                                    <div className="vendor-card-stats">
                                        <span>🗓️ {vendor.experience.years_in_business} years</span>
                                        <span>🎉 {vendor.experience.total_events_completed}+ events</span>
                                    </div>

                                    <div className="vendor-card-footer">
                                        <div className="vendor-price">
                                            <span className="price-label">Starting</span>
                                            <span className="price-value">₹{vendor.price_starting.toLocaleString()}</span>
                                        </div>
                                        <span className="view-btn">View Details →</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {filteredVendors.length === 0 && (
                        <div className="no-results">
                            <span className="no-results-icon">🔍</span>
                            <h3>No vendors found</h3>
                            <p>Try adjusting your filters or search query</p>
                            <button
                                className="btn btn-primary"
                                onClick={() => {
                                    setSelectedCategory('all')
                                    setSelectedCity('All Cities')
                                    setSearchQuery('')
                                }}
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    )
}

export default VendorMarketplace
