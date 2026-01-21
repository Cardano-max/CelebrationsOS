import { Link } from 'react-router-dom'
import './LandingPage.css'

const eventTypes = [
    { id: 'wedding', name: 'Wedding', emoji: '💒', description: 'Multi-day celebrations' },
    { id: 'birthday', name: 'Birthday', emoji: '🎂', description: 'All ages party planning' },
    { id: 'baby_shower', name: 'Baby Shower', emoji: '👶', description: 'Welcome the little one' },
    { id: 'welcome_baby', name: 'Welcome Baby', emoji: '🍼', description: 'Naming ceremony & more' },
    { id: 'anniversary', name: 'Anniversary', emoji: '💑', description: 'Celebrate your love' },
    { id: 'engagement', name: 'Engagement', emoji: '💍', description: 'Ring ceremony & party' },
]

const features = [
    {
        icon: '📋',
        title: 'Smart Checklist',
        description: 'AI-generated task lists based on Indian traditions & your preferences'
    },
    {
        icon: '🏪',
        title: '100+ Vendor Categories',
        description: 'From decorators to caterers, all verified and trusted'
    },
    {
        icon: '💰',
        title: 'Budget Manager',
        description: 'Track expenses, split payments, store bills'
    },
    {
        icon: '💌',
        title: 'Digital Invitations',
        description: 'Beautiful cards & videos with RSVP tracking'
    },
    {
        icon: '🤖',
        title: 'AI Planning',
        description: 'Get personalized suggestions and reminders'
    },
    {
        icon: '✅',
        title: 'Verified Vendors',
        description: 'GST verified, reviewed, and trusted professionals'
    },
]

const stats = [
    { value: '10,000+', label: 'Events Planned' },
    { value: '5,000+', label: 'Verified Vendors' },
    { value: '50+', label: 'Cities Covered' },
    { value: '4.9★', label: 'User Rating' },
]

const testimonials = [
    {
        name: 'Priya & Rahul',
        event: 'Wedding in Jaipur',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=100&h=100&fit=crop',
        text: 'CelebrationOS made our wedding planning stress-free! The vendor recommendations were perfect.'
    },
    {
        name: 'Ananya Sharma',
        event: 'Baby Shower in Mumbai',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        text: 'Amazing platform! Found the best balloon decorator and the checklist kept everything organized.'
    },
    {
        name: 'Vikram Singh',
        event: 'Birthday Party in Delhi',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        text: 'The budget tracking feature saved me from overspending. Highly recommended!'
    },
]

function LandingPage() {
    return (
        <div className="landing-page">
            {/* Navigation */}
            <nav className="navbar glass">
                <div className="container navbar-content">
                    <Link to="/" className="logo">
                        <span className="logo-icon">🎉</span>
                        <span className="logo-text">Celebration<span className="text-gradient">OS</span></span>
                    </Link>
                    <div className="nav-links">
                        <a href="#features">Features</a>
                        <a href="#vendors">Vendors</a>
                        <a href="#testimonials">Reviews</a>
                        <Link to="/admin" className="nav-link-admin">Admin</Link>
                    </div>
                    <div className="nav-actions">
                        <Link to="/onboarding" className="btn btn-primary">
                            Start Planning ✨
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg">
                    <div className="hero-gradient-1"></div>
                    <div className="hero-gradient-2"></div>
                    <div className="hero-gradient-3"></div>
                    <div className="floating-elements">
                        <span className="float-emoji" style={{ top: '20%', left: '10%' }}>💐</span>
                        <span className="float-emoji" style={{ top: '60%', left: '5%' }}>🎊</span>
                        <span className="float-emoji" style={{ top: '30%', right: '10%' }}>💒</span>
                        <span className="float-emoji" style={{ top: '70%', right: '15%' }}>🎂</span>
                        <span className="float-emoji" style={{ top: '15%', right: '25%' }}>✨</span>
                    </div>
                </div>
                <div className="container hero-content">
                    <div className="hero-badge animate-fade-in">
                        <span>🇮🇳</span> India's #1 Celebration Platform
                    </div>
                    <h1 className="hero-title animate-fade-in-up">
                        Plan Your Perfect
                        <span className="text-gradient"> Celebration</span>
                    </h1>
                    <p className="hero-subtitle animate-fade-in-up stagger-1">
                        From weddings to birthdays, we help you create unforgettable moments
                        with AI-powered planning, verified vendors, and smart tools.
                    </p>
                    <div className="hero-cta animate-fade-in-up stagger-2">
                        <Link to="/onboarding" className="btn btn-primary btn-lg">
                            Start Planning Free
                            <span>→</span>
                        </Link>
                        <Link to="/vendors" className="btn btn-secondary btn-lg">
                            Browse Vendors
                        </Link>
                    </div>
                    <div className="hero-trust animate-fade-in-up stagger-3">
                        <div className="trust-avatars">
                            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop" alt="" />
                            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop" alt="" />
                            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop" alt="" />
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop" alt="" />
                        </div>
                        <span>Trusted by 10,000+ families across India</span>
                    </div>
                </div>
            </section>

            {/* Event Types */}
            <section className="events-section" id="events">
                <div className="container">
                    <div className="section-header">
                        <h2>What Are You <span className="text-gradient">Celebrating?</span></h2>
                        <p>Choose your event type to get started with personalized planning</p>
                    </div>
                    <div className="events-grid">
                        {eventTypes.map((event, index) => (
                            <Link
                                to={`/onboarding?event=${event.id}`}
                                key={event.id}
                                className="event-card animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <span className="event-emoji">{event.emoji}</span>
                                <h3>{event.name}</h3>
                                <p>{event.description}</p>
                                <span className="event-arrow">→</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="features-section" id="features">
                <div className="container">
                    <div className="section-header">
                        <h2>Everything You Need to <span className="text-gradient">Plan & Execute</span></h2>
                        <p>Powerful tools designed for Indian celebrations</p>
                    </div>
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="feature-card card-glass animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <span className="feature-icon">{feature.icon}</span>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-item">
                                <div className="stat-value text-gradient">{stat.value}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="how-it-works">
                <div className="container">
                    <div className="section-header">
                        <h2>How It <span className="text-gradient">Works</span></h2>
                        <p>Get started in minutes, plan with confidence</p>
                    </div>
                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-number">1</div>
                            <h3>Tell Us About Your Event</h3>
                            <p>Answer a few quick questions about your celebration, budget, and preferences</p>
                        </div>
                        <div className="step-arrow">→</div>
                        <div className="step-card">
                            <div className="step-number">2</div>
                            <h3>Get Your Smart Plan</h3>
                            <p>Receive a personalized checklist, budget breakdown, and vendor recommendations</p>
                        </div>
                        <div className="step-arrow">→</div>
                        <div className="step-card">
                            <div className="step-number">3</div>
                            <h3>Connect & Book</h3>
                            <p>Chat with verified vendors, compare quotes, and book with confidence</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="testimonials-section" id="testimonials">
                <div className="container">
                    <div className="section-header">
                        <h2>Loved by <span className="text-gradient">Families</span></h2>
                        <p>See what our users are saying</p>
                    </div>
                    <div className="testimonials-grid">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="testimonial-card card-glass">
                                <div className="testimonial-header">
                                    <img src={testimonial.image} alt={testimonial.name} className="testimonial-avatar" />
                                    <div>
                                        <h4>{testimonial.name}</h4>
                                        <p>{testimonial.event}</p>
                                    </div>
                                </div>
                                <p className="testimonial-text">"{testimonial.text}"</p>
                                <div className="testimonial-stars">★★★★★</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card">
                        <h2>Ready to Start Planning?</h2>
                        <p>Join thousands of families who trust CelebrationOS for their special moments</p>
                        <Link to="/onboarding" className="btn btn-primary btn-lg">
                            Get Started Free →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <Link to="/" className="logo">
                                <span className="logo-icon">🎉</span>
                                <span className="logo-text">Celebration<span className="text-gradient">OS</span></span>
                            </Link>
                            <p>India's Complete Wedding & Celebration Management Platform</p>
                        </div>
                        <div className="footer-links">
                            <div className="footer-column">
                                <h4>Events</h4>
                                <a href="#">Wedding</a>
                                <a href="#">Birthday</a>
                                <a href="#">Baby Shower</a>
                                <a href="#">Anniversary</a>
                            </div>
                            <div className="footer-column">
                                <h4>For Vendors</h4>
                                <a href="#">Join as Vendor</a>
                                <a href="#">Vendor Login</a>
                                <a href="#">Success Stories</a>
                            </div>
                            <div className="footer-column">
                                <h4>Company</h4>
                                <a href="#">About Us</a>
                                <a href="#">Contact</a>
                                <a href="#">Privacy Policy</a>
                                <a href="#">Terms of Service</a>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>© 2024 CelebrationOS. Made with ❤️ in India</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default LandingPage
