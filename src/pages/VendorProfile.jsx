import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { mockVendors } from '../data/mockVendors'
import './VendorProfile.css'

function VendorProfile() {
    const { id } = useParams()
    const [activeTab, setActiveTab] = useState('overview')
    const [showBookingModal, setShowBookingModal] = useState(false)

    const vendor = mockVendors.find(v => v.id === parseInt(id))

    if (!vendor) {
        return (
            <div className="vendor-not-found">
                <h2>Vendor not found</h2>
                <Link to="/vendors" className="btn btn-primary">Back to Marketplace</Link>
            </div>
        )
    }

    const verificationBadges = [
        { key: 'gst_verified', label: 'GST Verified', icon: '📋' },
        { key: 'pan_verified', label: 'PAN Verified', icon: '🪪' },
        { key: 'bank_verified', label: 'Bank Verified', icon: '🏦' },
        { key: 'address_verified', label: 'Address Verified', icon: '📍' },
        { key: 'phone_verified', label: 'Phone Verified', icon: '📱' },
        { key: 'whatsapp_verified', label: 'WhatsApp Verified', icon: '💬' },
    ]

    const activeVerifications = verificationBadges.filter(b => vendor.verification[b.key])

    return (
        <div className="vendor-profile-page">
            {/* Header */}
            <header className="profile-header">
                <div className="container">
                    <Link to="/vendors" className="back-link">← Back to Vendors</Link>
                </div>
                <div className="header-bg" style={{ backgroundImage: `url(${vendor.cover_image})` }}>
                    <div className="header-overlay"></div>
                </div>
                <div className="container header-content">
                    <div className="vendor-main-info">
                        <div className="vendor-avatar">
                            {vendor.brand_name.charAt(0)}
                        </div>
                        <div className="vendor-details">
                            <div className="vendor-badges">
                                {vendor.badges.map((badge, i) => (
                                    <span key={i} className="badge badge-gold">🏆 {badge}</span>
                                ))}
                                {vendor.verification.gst_verified && (
                                    <span className="badge badge-verified">✓ Verified Business</span>
                                )}
                            </div>
                            <h1>{vendor.brand_name}</h1>
                            <p className="vendor-category">{vendor.category} • {vendor.subcategory}</p>
                            <p className="vendor-location">📍 {vendor.area}, {vendor.city}</p>
                        </div>
                        <div className="vendor-quick-stats">
                            <div className="quick-stat">
                                <span className="stat-value">⭐ {vendor.rating}</span>
                                <span className="stat-label">{vendor.reviews_count} reviews</span>
                            </div>
                            <div className="quick-stat">
                                <span className="stat-value">{vendor.experience.years_in_business}+</span>
                                <span className="stat-label">Years Exp</span>
                            </div>
                            <div className="quick-stat">
                                <span className="stat-value">{vendor.experience.total_events_completed}+</span>
                                <span className="stat-label">Events</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Navigation Tabs */}
            <div className="profile-tabs glass">
                <div className="container tabs-container">
                    <div className="tabs">
                        {['overview', 'gallery', 'packages', 'reviews', 'team'].map(tab => (
                            <button
                                key={tab}
                                className={`tab ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>
                    <div className="header-actions">
                        <button className="btn btn-secondary">💬 Chat</button>
                        <button className="btn btn-primary" onClick={() => setShowBookingModal(true)}>
                            Book Now →
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="profile-content container">
                <div className="content-grid">
                    {/* Left Column - Main Content */}
                    <main className="main-column">
                        {activeTab === 'overview' && (
                            <>
                                {/* Experience & Credibility */}
                                <section className="profile-section">
                                    <h2>⭐ Experience & Credibility</h2>
                                    <div className="experience-grid">
                                        <div className="experience-card">
                                            <span className="exp-icon">📅</span>
                                            <div className="exp-info">
                                                <span className="exp-value">{vendor.experience.years_in_business} Years</span>
                                                <span className="exp-label">In Business</span>
                                            </div>
                                        </div>
                                        <div className="experience-card">
                                            <span className="exp-icon">🎉</span>
                                            <div className="exp-info">
                                                <span className="exp-value">{vendor.experience.total_events_completed}+</span>
                                                <span className="exp-label">Events Completed</span>
                                            </div>
                                        </div>
                                        <div className="experience-card">
                                            <span className="exp-icon">📆</span>
                                            <div className="exp-info">
                                                <span className="exp-value">{vendor.experience.avg_events_per_month}</span>
                                                <span className="exp-label">Events/Month (Avg)</span>
                                            </div>
                                        </div>
                                        <div className="experience-card">
                                            <span className="exp-icon">👥</span>
                                            <div className="exp-info">
                                                <span className="exp-value">{vendor.team.team_size}</span>
                                                <span className="exp-label">Team Members</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="specializations">
                                        <p className="spec-label">Specializes in:</p>
                                        <div className="spec-tags">
                                            {vendor.experience.specialization_events.map((event, i) => (
                                                <span key={i} className="tag">{event}</span>
                                            ))}
                                        </div>
                                    </div>
                                </section>

                                {/* Verification - Trust Badges */}
                                <section className="profile-section verification-section">
                                    <h2>✅ Verified Business</h2>
                                    <div className="verification-grid">
                                        {verificationBadges.map(badge => (
                                            <div
                                                key={badge.key}
                                                className={`verification-item ${vendor.verification[badge.key] ? 'verified' : 'pending'}`}
                                            >
                                                <span className="ver-icon">{badge.icon}</span>
                                                <span className="ver-label">{badge.label}</span>
                                                <span className="ver-status">
                                                    {vendor.verification[badge.key] ? '✓' : '○'}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="trust-score">
                                        <div className="trust-progress">
                                            <div
                                                className="trust-bar"
                                                style={{ width: `${(activeVerifications.length / verificationBadges.length) * 100}%` }}
                                            ></div>
                                        </div>
                                        <p className="trust-text">
                                            {activeVerifications.length} of {verificationBadges.length} verifications complete
                                        </p>
                                    </div>
                                </section>

                                {/* Service Assurance */}
                                <section className="profile-section assurance-section">
                                    <h2>🛡️ Service Assurance</h2>
                                    <div className="assurance-grid">
                                        {vendor.assurance.on_time_guarantee && (
                                            <div className="assurance-item">
                                                <span className="assurance-icon">⏰</span>
                                                <span>On-Time Guarantee</span>
                                            </div>
                                        )}
                                        {vendor.assurance.replacement_policy && (
                                            <div className="assurance-item">
                                                <span className="assurance-icon">🔄</span>
                                                <span>Backup Team Available</span>
                                            </div>
                                        )}
                                        {vendor.assurance.emergency_support && (
                                            <div className="assurance-item">
                                                <span className="assurance-icon">☎️</span>
                                                <span>Event Day Support</span>
                                            </div>
                                        )}
                                    </div>
                                </section>

                                {/* Gallery Preview */}
                                <section className="profile-section">
                                    <div className="section-header-inline">
                                        <h2>📸 Work Gallery</h2>
                                        <button className="btn btn-ghost btn-sm" onClick={() => setActiveTab('gallery')}>
                                            View All →
                                        </button>
                                    </div>
                                    <div className="gallery-preview">
                                        {vendor.gallery.slice(0, 4).map((img, i) => (
                                            <div key={i} className="gallery-thumb" style={{ backgroundImage: `url(${img})` }}></div>
                                        ))}
                                    </div>
                                </section>
                            </>
                        )}

                        {activeTab === 'gallery' && (
                            <section className="profile-section">
                                <h2>📸 Real Work Gallery</h2>
                                <div className="gallery-full">
                                    {vendor.gallery.map((img, i) => (
                                        <div key={i} className="gallery-item-full">
                                            <img src={img} alt={`Work ${i + 1}`} />
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {activeTab === 'packages' && (
                            <section className="profile-section">
                                <h2>📦 Service Packages</h2>
                                <div className="packages-grid">
                                    {vendor.packages.map((pkg, i) => (
                                        <div key={i} className={`package-card ${i === 1 ? 'featured' : ''}`}>
                                            {i === 1 && <span className="package-badge">Popular</span>}
                                            <h3>{pkg.name}</h3>
                                            <p className="package-price">₹{pkg.price.toLocaleString()}</p>
                                            <p className="package-desc">{pkg.description}</p>
                                            <button className="btn btn-primary btn-sm" onClick={() => setShowBookingModal(true)}>
                                                Select Package
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {activeTab === 'reviews' && (
                            <section className="profile-section">
                                <h2>⭐ Client Reviews</h2>
                                <div className="reviews-summary">
                                    <div className="rating-large">
                                        <span className="rating-value">{vendor.rating}</span>
                                        <div className="rating-stars">★★★★★</div>
                                        <span className="rating-count">{vendor.reviews_count} verified reviews</span>
                                    </div>
                                </div>
                                <div className="reviews-list">
                                    {vendor.reviews.map((review, i) => (
                                        <div key={i} className="review-card">
                                            <div className="review-header">
                                                <div className="reviewer-avatar">{review.user.charAt(0)}</div>
                                                <div className="reviewer-info">
                                                    <h4>{review.user}</h4>
                                                    <p>{review.event} in {review.city}</p>
                                                </div>
                                                <div className="review-rating">
                                                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                                                </div>
                                            </div>
                                            <p className="review-text">"{review.text}"</p>
                                            {review.verified && (
                                                <span className="verified-badge">✓ Verified Booking</span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {activeTab === 'team' && (
                            <section className="profile-section">
                                <h2>👥 Our Team</h2>
                                <div className="team-header">
                                    <p>A team of {vendor.team.team_size} professionals ready to make your event special</p>
                                </div>
                                <div className="team-grid">
                                    {vendor.team.members.map((member, i) => (
                                        <div key={i} className="team-card">
                                            <img src={member.photo} alt={member.name} className="team-photo" />
                                            <h4>{member.name}</h4>
                                            <p className="team-role">{member.role}</p>
                                            <p className="team-exp">{member.experience} years experience</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </main>

                    {/* Right Column - Sidebar */}
                    <aside className="sidebar-column">
                        {/* Price Card */}
                        <div className="sidebar-card price-card">
                            <p className="price-label">Starting from</p>
                            <p className="price-value">₹{vendor.price_starting.toLocaleString()}</p>
                            <p className="price-range">{vendor.price_range}</p>
                            <button className="btn btn-primary btn-lg full-width" onClick={() => setShowBookingModal(true)}>
                                Get Quote →
                            </button>
                            <button className="btn btn-secondary full-width">
                                💬 Chat with Vendor
                            </button>
                        </div>

                        {/* Contact Card */}
                        <div className="sidebar-card">
                            <h3>📞 Contact</h3>
                            <div className="contact-info">
                                <p><strong>Contact Person:</strong> {vendor.business_handler.contact_person}</p>
                                <p><strong>Handled by:</strong> {vendor.business_handler.handled_by === 'owner' ? 'Owner' : 'Manager'}</p>
                                <p><strong>Working Hours:</strong> {vendor.business_handler.working_hours}</p>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="sidebar-card">
                            <h3>🌐 Social Proof</h3>
                            <div className="social-links">
                                {vendor.social.instagram && (
                                    <a href="#" className="social-link">
                                        <span>📷</span> {vendor.social.instagram}
                                    </a>
                                )}
                                {vendor.social.facebook && (
                                    <a href="#" className="social-link">
                                        <span>📘</span> {vendor.social.facebook}
                                    </a>
                                )}
                                {vendor.social.youtube && (
                                    <a href="#" className="social-link">
                                        <span>▶️</span> {vendor.social.youtube}
                                    </a>
                                )}
                                {vendor.social.google_business && (
                                    <a href="#" className="social-link">
                                        <span>⭐</span> Google: {vendor.social.google_business}/5
                                    </a>
                                )}
                                {vendor.social.website && (
                                    <a href="#" className="social-link">
                                        <span>🌐</span> {vendor.social.website}
                                    </a>
                                )}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            {/* Booking Modal */}
            {showBookingModal && (
                <div className="modal-overlay open" onClick={() => setShowBookingModal(false)}>
                    <div className="modal booking-modal" onClick={e => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setShowBookingModal(false)}>×</button>
                        <h2>Book {vendor.brand_name}</h2>
                        <p className="modal-subtitle">Fill in your details to get a quote</p>

                        <form className="booking-form">
                            <div className="input-group">
                                <label className="input-label">Your Name</label>
                                <input type="text" className="input" placeholder="Enter your name" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Mobile Number</label>
                                <input type="tel" className="input" placeholder="+91 9876543210" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Event Date</label>
                                <input type="date" className="input" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Message (Optional)</label>
                                <textarea className="input" rows="3" placeholder="Tell us about your requirements..."></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary btn-lg full-width">
                                Send Enquiry
                            </button>
                        </form>

                        <p className="modal-note">
                            📱 You will also receive details on WhatsApp
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}

export default VendorProfile
