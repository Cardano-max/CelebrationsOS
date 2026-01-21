import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import OnboardingFlow from './pages/OnboardingFlow'
import Dashboard from './pages/Dashboard'
import VendorMarketplace from './pages/VendorMarketplace'
import VendorProfile from './pages/VendorProfile'
import AdminDashboard from './pages/admin/AdminDashboard'

function App() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/onboarding" element={<OnboardingFlow />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/vendors" element={<VendorMarketplace />} />
            <Route path="/vendor/:id" element={<VendorProfile />} />
            <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
    )
}

export default App
