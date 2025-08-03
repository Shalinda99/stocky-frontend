import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import StockMarketBackground from '../../components/background/StockMarketBackground';
import { companies } from '../../data/companies';
import { teamMembers } from '../../data/teamMembers';

/**
 * Landing page component with team information and company selection
 */
const LandingPage = ({ onCompanySelect }) => {
    const [selectedCompany, setSelectedCompany] = useState('');
    const [showTeam, setShowTeam] = useState(false);
    const teamRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShowTeam(true);
                }
            },
            { threshold: 0.3 }
        );

        if (teamRef.current) {
            observer.observe(teamRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const handleCompanySelect = () => {
        if (selectedCompany) {
            onCompanySelect(companies.find(c => c.id === selectedCompany));
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
            <StockMarketBackground />

            {/* Hero Section */}
            <div className="relative z-10 min-h-screen flex items-center justify-center px-6">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="mb-8 animate-pulse">
                        <div className="text-6xl mb-4">🌌</div>
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                          <span className="bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                            Multimodal Data Integration
                          </span>
                        </h1>
                        <h2 className="text-3xl md:text-4xl font-semibold text-gray-200 mb-4">
                            for Stock Investment Decision Making
                        </h2>
                        <div className="text-xl text-green-400 font-medium">
                            🧠 Group Name: <span className="text-yellow-400">Hustle Squad</span> 🛡️
                        </div>
                    </div>

                    <div className="animate-bounce mt-12">
                        <ChevronDown className="w-12 h-12 text-white mx-auto opacity-60" />
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div ref={teamRef} className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
                        Meet the <span className="text-green-400">Hustle Squad</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map((member, index) => (
                            <div
                                key={member.name}
                                className={`transform transition-all duration-1000 ${
                                    showTeam
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-20 opacity-0'
                                }`}
                                style={{ transitionDelay: `${index * 200}ms` }}
                            >
                                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105">
                                    <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-green-400/30">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                                    <p className="text-green-400">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Company Selection Section */}
            <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20">
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                        Select a <span className="text-blue-400">Company</span>
                    </h2>
                    <p className="text-xl text-gray-300 mb-12">
                        Choose from S&P SL 20 companies to analyze investment opportunities
                    </p>

                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
                        <select
                            value={selectedCompany}
                            onChange={(e) => setSelectedCompany(e.target.value)}
                            className="w-full bg-white/20 text-white text-lg p-4 rounded-xl border border-white/30 focus:border-green-400 focus:outline-none mb-6"
                        >
                            <option value="" className="text-gray-800">Select a company...</option>
                            {companies.map(company => (
                                <option key={company.id} value={company.id} className="text-gray-800">
                                    {company.name}
                                </option>
                            ))}
                        </select>

                        <button
                            onClick={handleCompanySelect}
                            disabled={!selectedCompany}
                            className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
                        >
                            Analyze Company
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;