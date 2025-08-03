import React, { useState } from 'react';
import LandingPage from './pages/landing/LandingPage';
import Dashboard from './pages/dashboard/Dashboard';

/**
 * Main application component that manages routing between views
 */
export default function StockInvestmentApp() {
    const [currentView, setCurrentView] = useState('landing');
    const [selectedCompany, setSelectedCompany] = useState(null);

    const handleCompanySelect = (company) => {
        setSelectedCompany(company);
        setCurrentView('dashboard');
    };

    const handleBackToLanding = () => {
        setCurrentView('landing');
        setSelectedCompany(null);
    };

    return (
        <div className="font-sans">
            {currentView === 'landing' ? (
                <LandingPage onCompanySelect={handleCompanySelect} />
            ) : (
                <Dashboard company={selectedCompany} onBack={handleBackToLanding} />
            )}
        </div>
    );
}