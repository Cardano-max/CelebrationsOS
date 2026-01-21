import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import './OnboardingFlow.css'

const steps = [
    { id: 1, title: 'Event Type', subtitle: 'What are you celebrating?' },
    { id: 2, title: 'Event Date', subtitle: 'When is your celebration?' },
    { id: 3, title: 'Location', subtitle: 'Where will it happen?' },
    { id: 4, title: 'Guest Count', subtitle: 'How many guests expected?' },
    { id: 5, title: 'Budget', subtitle: 'What\'s your budget range?' },
    { id: 6, title: 'Services', subtitle: 'What services do you need?' },
    { id: 7, title: 'Planning Style', subtitle: 'How do you want to plan?' },
    { id: 8, title: 'Event Manager', subtitle: 'Who is handling this?' },
    { id: 9, title: 'Payment', subtitle: 'Who will pay?' },
    { id: 10, title: 'Priority', subtitle: 'What matters most?' },
]

const eventTypes = [
    { id: 'wedding', name: 'Wedding', emoji: '💒', desc: 'Multi-day celebration' },
    { id: 'birthday', name: 'Birthday', emoji: '🎂', desc: 'Party planning' },
    { id: 'baby_shower', name: 'Baby Shower', emoji: '👶', desc: 'Welcome little one' },
    { id: 'welcome_baby', name: 'Welcome Baby', emoji: '🍼', desc: 'Naming ceremony' },
    { id: 'anniversary', name: 'Anniversary', emoji: '💑', desc: 'Celebrate love' },
    { id: 'engagement', name: 'Engagement', emoji: '💍', desc: 'Ring ceremony' },
]

const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata',
    'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Chandigarh',
    'Indore', 'Bhopal', 'Vadodara', 'Nagpur', 'Coimbatore', 'Kochi'
]

const guestRanges = [
    { id: 'under_20', label: 'Under 20', desc: 'Intimate gathering', emoji: '👨‍👩‍👧' },
    { id: '20_50', label: '20-50', desc: 'Small celebration', emoji: '👨‍👩‍👧‍👦' },
    { id: '50_100', label: '50-100', desc: 'Medium event', emoji: '👪' },
    { id: '100_300', label: '100-300', desc: 'Large celebration', emoji: '🎉' },
    { id: '300_plus', label: '300+', desc: 'Grand event', emoji: '🏟️' },
]

const budgetRanges = [
    { id: '10k_25k', label: '₹10K - ₹25K', desc: 'Budget friendly' },
    { id: '25k_50k', label: '₹25K - ₹50K', desc: 'Standard' },
    { id: '50k_1l', label: '₹50K - ₹1L', desc: 'Premium' },
    { id: '1l_3l', label: '₹1L - ₹3L', desc: 'Luxury' },
    { id: '3l_plus', label: '₹3L+', desc: 'Grand celebration' },
    { id: 'not_decided', label: 'Not decided yet', desc: 'Help me plan' },
]

const services = [
    { id: 'decor', name: 'Decoration', emoji: '🎨' },
    { id: 'balloon', name: 'Balloon Decor', emoji: '🎈' },
    { id: 'photographer', name: 'Photography', emoji: '📸' },
    { id: 'videographer', name: 'Videography', emoji: '🎥' },
    { id: 'makeup', name: 'Makeup Artist', emoji: '💄' },
    { id: 'mehndi', name: 'Mehndi Artist', emoji: '👐' },
    { id: 'catering', name: 'Catering', emoji: '🍽️' },
    { id: 'cake', name: 'Cake', emoji: '🎂' },
    { id: 'dj', name: 'DJ / Music', emoji: '🎵' },
    { id: 'pandit', name: 'Pandit Ji', emoji: '🙏' },
    { id: 'invitation', name: 'Invitations', emoji: '💌' },
    { id: 'return_gifts', name: 'Return Gifts', emoji: '🎁' },
    { id: 'lighting', name: 'Lighting', emoji: '💡' },
    { id: 'transport', name: 'Transport', emoji: '🚗' },
    { id: 'venue', name: 'Venue', emoji: '🏛️' },
    { id: 'not_sure', name: 'Not sure yet', emoji: '🤔' },
]

const planningStyles = [
    { id: 'self_plan', name: 'I\'ll plan myself', emoji: '📝', desc: 'Just show me options' },
    { id: 'need_suggestions', name: 'Need suggestions', emoji: '💡', desc: 'Guide me with AI' },
    { id: 'expert_help', name: 'Want expert help', emoji: '👨‍💼', desc: 'Connect me to planner' },
]

const managers = [
    { id: 'self', name: 'Myself', emoji: '🙋' },
    { id: 'father', name: 'Father', emoji: '👨' },
    { id: 'mother', name: 'Mother', emoji: '👩' },
    { id: 'cousin', name: 'Cousin / Friend', emoji: '👥' },
    { id: 'planner', name: 'Professional Planner', emoji: '👔' },
]

const paymentHandlers = [
    { id: 'bride_side', name: 'Bride\'s Family', emoji: '👰' },
    { id: 'groom_side', name: 'Groom\'s Family', emoji: '🤵' },
    { id: 'both', name: 'Both Families', emoji: '🤝' },
    { id: 'self', name: 'Self', emoji: '💁' },
    { id: 'decide_later', name: 'Decide Later', emoji: '🤔' },
]

const priorities = [
    { id: 'budget_friendly', name: 'Budget Friendly', emoji: '💰', desc: 'Get best value' },
    { id: 'premium_look', name: 'Premium Look', emoji: '✨', desc: 'Luxury experience' },
    { id: 'experienced', name: 'Experienced Vendors', emoji: '⭐', desc: 'Proven track record' },
    { id: 'fast', name: 'Fast & Simple', emoji: '⚡', desc: 'Quick booking' },
    { id: 'trendy', name: 'Trendy & Instagram', emoji: '📱', desc: 'Modern & viral' },
]

function OnboardingFlow() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const [currentStep, setCurrentStep] = useState(1)
    const [showOTP, setShowOTP] = useState(false)
    const [otp, setOtp] = useState(['', '', '', ''])
    const [phone, setPhone] = useState('')

    const [preferences, setPreferences] = useState({
        event_type: searchParams.get('event') || '',
        event_date: '',
        date_status: 'fixed',
        city: '',
        area: '',
        guest_range: '',
        budget_range: '',
        services_required: [],
        planning_style: '',
        managed_by: '',
        payment_handled_by: '',
        priority_preference: '',
    })

    useEffect(() => {
        if (searchParams.get('event')) {
            setPreferences(prev => ({ ...prev, event_type: searchParams.get('event') }))
        }
    }, [searchParams])

    const progress = (currentStep / steps.length) * 100

    const updatePreference = (key, value) => {
        setPreferences(prev => ({ ...prev, [key]: value }))
    }

    const toggleService = (serviceId) => {
        setPreferences(prev => ({
            ...prev,
            services_required: prev.services_required.includes(serviceId)
                ? prev.services_required.filter(s => s !== serviceId)
                : [...prev.services_required, serviceId]
        }))
    }

    const nextStep = () => {
        if (currentStep < steps.length) {
            setCurrentStep(prev => prev + 1)
        } else {
            setShowOTP(true)
        }
    }

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1)
        }
    }

    const handleOTPChange = (index, value) => {
        if (value.length <= 1) {
            const newOtp = [...otp]
            newOtp[index] = value
            setOtp(newOtp)
            if (value && index < 3) {
                document.getElementById(`otp-${index + 1}`)?.focus()
            }
        }
    }

    const verifyOTP = () => {
        // Save preferences to localStorage
        localStorage.setItem('celebrationos_preferences', JSON.stringify(preferences))
        localStorage.setItem('celebrationos_phone', phone)
        localStorage.setItem('celebrationos_user', JSON.stringify({
            phone,
            preferences,
            created_at: new Date().toISOString()
        }))
        navigate('/dashboard')
    }

    const canProceed = () => {
        switch (currentStep) {
            case 1: return preferences.event_type !== ''
            case 2: return preferences.date_status === 'not_fixed' || preferences.event_date !== ''
            case 3: return preferences.city !== ''
            case 4: return preferences.guest_range !== ''
            case 5: return preferences.budget_range !== ''
            case 6: return preferences.services_required.length > 0
            case 7: return preferences.planning_style !== ''
            case 8: return preferences.managed_by !== ''
            case 9: return preferences.payment_handled_by !== ''
            case 10: return preferences.priority_preference !== ''
            default: return true
        }
    }

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="step-content">
                        <div className="event-grid">
                            {eventTypes.map(event => (
                                <div
                                    key={event.id}
                                    className={`select-card ${preferences.event_type === event.id ? 'selected' : ''}`}
                                    onClick={() => updatePreference('event_type', event.id)}
                                >
                                    <span className="select-card-icon">{event.emoji}</span>
                                    <span className="select-card-title">{event.name}</span>
                                    <span className="select-card-subtitle">{event.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )

            case 2:
                return (
                    <div className="step-content">
                        <div className="date-options">
                            <div
                                className={`date-toggle ${preferences.date_status === 'fixed' ? 'active' : ''}`}
                                onClick={() => updatePreference('date_status', 'fixed')}
                            >
                                Date is Fixed
                            </div>
                            <div
                                className={`date-toggle ${preferences.date_status === 'not_fixed' ? 'active' : ''}`}
                                onClick={() => updatePreference('date_status', 'not_fixed')}
                            >
                                Not Fixed Yet
                            </div>
                        </div>
                        {preferences.date_status === 'fixed' && (
                            <div className="date-picker-wrapper">
                                <input
                                    type="date"
                                    className="input input-lg date-input"
                                    value={preferences.event_date}
                                    onChange={(e) => updatePreference('event_date', e.target.value)}
                                    min={new Date().toISOString().split('T')[0]}
                                />
                                <p className="date-hint">
                                    {preferences.event_date && (
                                        <>
                                            📅 {new Date(preferences.event_date).toLocaleDateString('en-IN', {
                                                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                                            })}
                                        </>
                                    )}
                                </p>
                            </div>
                        )}
                    </div>
                )

            case 3:
                return (
                    <div className="step-content">
                        <div className="city-search">
                            <input
                                type="text"
                                className="input input-lg"
                                placeholder="🔍 Search your city..."
                                value={preferences.city}
                                onChange={(e) => updatePreference('city', e.target.value)}
                            />
                        </div>
                        <div className="city-grid">
                            {cities
                                .filter(city => city.toLowerCase().includes(preferences.city.toLowerCase()))
                                .map(city => (
                                    <div
                                        key={city}
                                        className={`city-chip ${preferences.city === city ? 'selected' : ''}`}
                                        onClick={() => updatePreference('city', city)}
                                    >
                                        📍 {city}
                                    </div>
                                ))}
                        </div>
                        <div className="area-input">
                            <input
                                type="text"
                                className="input"
                                placeholder="Area / Locality (optional)"
                                value={preferences.area}
                                onChange={(e) => updatePreference('area', e.target.value)}
                            />
                        </div>
                    </div>
                )

            case 4:
                return (
                    <div className="step-content">
                        <div className="guest-grid">
                            {guestRanges.map(range => (
                                <div
                                    key={range.id}
                                    className={`select-card ${preferences.guest_range === range.id ? 'selected' : ''}`}
                                    onClick={() => updatePreference('guest_range', range.id)}
                                >
                                    <span className="select-card-icon">{range.emoji}</span>
                                    <span className="select-card-title">{range.label}</span>
                                    <span className="select-card-subtitle">{range.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )

            case 5:
                return (
                    <div className="step-content">
                        <div className="budget-grid">
                            {budgetRanges.map(range => (
                                <div
                                    key={range.id}
                                    className={`budget-card ${preferences.budget_range === range.id ? 'selected' : ''}`}
                                    onClick={() => updatePreference('budget_range', range.id)}
                                >
                                    <span className="budget-amount">{range.label}</span>
                                    <span className="budget-desc">{range.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )

            case 6:
                return (
                    <div className="step-content">
                        <p className="services-hint">Select all that apply</p>
                        <div className="services-grid">
                            {services.map(service => (
                                <div
                                    key={service.id}
                                    className={`service-chip ${preferences.services_required.includes(service.id) ? 'selected' : ''}`}
                                    onClick={() => toggleService(service.id)}
                                >
                                    <span>{service.emoji}</span>
                                    <span>{service.name}</span>
                                    {preferences.services_required.includes(service.id) && (
                                        <span className="check-mark">✓</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )

            case 7:
                return (
                    <div className="step-content">
                        <div className="planning-grid">
                            {planningStyles.map(style => (
                                <div
                                    key={style.id}
                                    className={`select-card ${preferences.planning_style === style.id ? 'selected' : ''}`}
                                    onClick={() => updatePreference('planning_style', style.id)}
                                >
                                    <span className="select-card-icon">{style.emoji}</span>
                                    <span className="select-card-title">{style.name}</span>
                                    <span className="select-card-subtitle">{style.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )

            case 8:
                return (
                    <div className="step-content">
                        <div className="manager-grid">
                            {managers.map(manager => (
                                <div
                                    key={manager.id}
                                    className={`manager-chip ${preferences.managed_by === manager.id ? 'selected' : ''}`}
                                    onClick={() => updatePreference('managed_by', manager.id)}
                                >
                                    <span className="manager-emoji">{manager.emoji}</span>
                                    <span>{manager.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )

            case 9:
                return (
                    <div className="step-content">
                        <div className="payment-grid">
                            {paymentHandlers.map(handler => (
                                <div
                                    key={handler.id}
                                    className={`manager-chip ${preferences.payment_handled_by === handler.id ? 'selected' : ''}`}
                                    onClick={() => updatePreference('payment_handled_by', handler.id)}
                                >
                                    <span className="manager-emoji">{handler.emoji}</span>
                                    <span>{handler.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )

            case 10:
                return (
                    <div className="step-content">
                        <div className="priority-grid">
                            {priorities.map(priority => (
                                <div
                                    key={priority.id}
                                    className={`select-card ${preferences.priority_preference === priority.id ? 'selected' : ''}`}
                                    onClick={() => updatePreference('priority_preference', priority.id)}
                                >
                                    <span className="select-card-icon">{priority.emoji}</span>
                                    <span className="select-card-title">{priority.name}</span>
                                    <span className="select-card-subtitle">{priority.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )

            default:
                return null
        }
    }

    if (showOTP) {
        return (
            <div className="onboarding-page">
                <div className="onboarding-container">
                    <div className="otp-screen animate-fade-in">
                        <div className="otp-icon">📱</div>
                        <h2>Verify Your Number</h2>
                        <p>Enter your mobile number to get your personalized plan</p>

                        <div className="phone-input-wrapper">
                            <span className="phone-prefix">🇮🇳 +91</span>
                            <input
                                type="tel"
                                className="input phone-input"
                                placeholder="Enter 10-digit mobile"
                                maxLength={10}
                                value={phone}
                                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                            />
                        </div>

                        {phone.length === 10 && (
                            <div className="otp-section animate-fade-in-up">
                                <p className="otp-sent">OTP sent to +91 {phone}</p>
                                <div className="otp-inputs">
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            id={`otp-${index}`}
                                            type="text"
                                            maxLength={1}
                                            className="otp-input"
                                            value={digit}
                                            onChange={(e) => handleOTPChange(index, e.target.value)}
                                        />
                                    ))}
                                </div>
                                <p className="otp-hint">Demo: Enter any 4 digits</p>
                            </div>
                        )}

                        <div className="otp-actions">
                            <button className="btn btn-ghost" onClick={() => setShowOTP(false)}>
                                ← Back
                            </button>
                            <button
                                className="btn btn-primary btn-lg"
                                disabled={phone.length !== 10 || otp.join('').length !== 4}
                                onClick={verifyOTP}
                            >
                                Get My Plan ✨
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="onboarding-page">
            <div className="onboarding-container">
                {/* Header */}
                <div className="onboarding-header">
                    <button className="btn btn-ghost back-btn" onClick={() => currentStep === 1 ? navigate('/') : prevStep()}>
                        ← {currentStep === 1 ? 'Home' : 'Back'}
                    </button>
                    <div className="step-indicator">
                        Step {currentStep} of {steps.length}
                    </div>
                    <button className="btn btn-ghost skip-btn" onClick={nextStep}>
                        Skip
                    </button>
                </div>

                {/* Progress Bar */}
                <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                </div>

                {/* Step Title */}
                <div className="step-header animate-fade-in">
                    <h1>{steps[currentStep - 1].title}</h1>
                    <p>{steps[currentStep - 1].subtitle}</p>
                </div>

                {/* Step Content */}
                <div className="step-wrapper">
                    {renderStep()}
                </div>

                {/* Navigation */}
                <div className="onboarding-footer">
                    <button
                        className="btn btn-primary btn-lg continue-btn"
                        onClick={nextStep}
                        disabled={!canProceed()}
                    >
                        {currentStep === steps.length ? 'Complete Setup' : 'Continue'} →
                    </button>
                </div>
            </div>

            {/* Side Preview */}
            <div className="onboarding-preview">
                <div className="preview-card glass-strong">
                    <h3>Your Event Summary</h3>
                    <div className="preview-items">
                        {preferences.event_type && (
                            <div className="preview-item">
                                <span className="preview-label">Event</span>
                                <span className="preview-value">
                                    {eventTypes.find(e => e.id === preferences.event_type)?.emoji}{' '}
                                    {eventTypes.find(e => e.id === preferences.event_type)?.name}
                                </span>
                            </div>
                        )}
                        {preferences.city && (
                            <div className="preview-item">
                                <span className="preview-label">Location</span>
                                <span className="preview-value">📍 {preferences.city}</span>
                            </div>
                        )}
                        {preferences.event_date && (
                            <div className="preview-item">
                                <span className="preview-label">Date</span>
                                <span className="preview-value">📅 {new Date(preferences.event_date).toLocaleDateString('en-IN')}</span>
                            </div>
                        )}
                        {preferences.guest_range && (
                            <div className="preview-item">
                                <span className="preview-label">Guests</span>
                                <span className="preview-value">
                                    {guestRanges.find(g => g.id === preferences.guest_range)?.label}
                                </span>
                            </div>
                        )}
                        {preferences.budget_range && (
                            <div className="preview-item">
                                <span className="preview-label">Budget</span>
                                <span className="preview-value">
                                    {budgetRanges.find(b => b.id === preferences.budget_range)?.label}
                                </span>
                            </div>
                        )}
                        {preferences.services_required.length > 0 && (
                            <div className="preview-item">
                                <span className="preview-label">Services</span>
                                <span className="preview-value">
                                    {preferences.services_required.length} selected
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OnboardingFlow
