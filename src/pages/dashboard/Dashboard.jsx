import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Download, TrendingUp, Shield, BarChart3 } from 'lucide-react';
import { generateMockPriceData, generateEVTData } from '../../utils/dataGenerators';

/**
 * Dashboard component for displaying company analysis and charts
 */
const Dashboard = ({ company, onBack }) => {
    const [priceData] = useState(generateMockPriceData());
    const [evtData] = useState(generateEVTData());

    // Mock financial metrics
    const returnPercentage = 12.5;
    const varPercentage = 8.3;

    const downloadStatement = () => {
        // Mock download functionality
        alert(`Downloading financial statement for ${company.name}...`);
        // In real implementation, this would trigger a backend API call
        // fetch(`/api/financial-statement/${company.id}`)
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
            {/* Header */}
            <div className="bg-black/20 backdrop-blur-lg border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <button
                        onClick={onBack}
                        className="text-green-400 hover:text-green-300 mb-4 flex items-center gap-2"
                    >
                        ← Back to Company Selection
                    </button>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                        {company.name}
                    </h1>
                    <p className="text-xl text-gray-300">{company.description}</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Main Chart */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-white">Actual vs Predicted Prices</h2>
                        <button
                            onClick={downloadStatement}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                        >
                            <Download className="w-4 h-4" />
                            Download Statement
                        </button>
                    </div>

                    <div className="h-96">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={priceData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                <XAxis dataKey="date" stroke="#9CA3AF" />
                                <YAxis stroke="#9CA3AF" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                                        border: 'none',
                                        borderRadius: '8px',
                                        color: 'white'
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="actual"
                                    stroke="#10B981"
                                    strokeWidth={3}
                                    dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                                    name="Actual Price"
                                />
                                <Line
                                    type="monotone"
                                    dataKey="predicted"
                                    stroke="#3B82F6"
                                    strokeWidth={3}
                                    strokeDasharray="5 5"
                                    dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                                    name="Predicted Price"
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Metrics Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Return % Card */}
                    <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur-lg rounded-2xl p-6 border border-green-500/30">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-semibold text-white">Return %</h3>
                            <TrendingUp className="w-8 h-8 text-green-400" />
                        </div>
                        <div className="text-4xl font-bold text-green-400 mb-2">
                            {returnPercentage > 0 ? '+' : ''}{returnPercentage}%
                        </div>
                        <p className="text-gray-300">Expected annual return</p>
                    </div>

                    {/* VaR % Card */}
                    <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 backdrop-blur-lg rounded-2xl p-6 border border-red-500/30">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-semibold text-white">VaR %</h3>
                            <Shield className="w-8 h-8 text-red-400" />
                        </div>
                        <div className="text-4xl font-bold text-red-400 mb-2">
                            {varPercentage}%
                        </div>
                        <p className="text-gray-300">Value at Risk (95% confidence)</p>
                    </div>

                    {/* EVT Graph Card */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-semibold text-white">EVT Analysis</h3>
                            <BarChart3 className="w-8 h-8 text-purple-400" />
                        </div>
                        <div className="h-32">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={evtData}>
                                    <Area
                                        type="monotone"
                                        dataKey="probability"
                                        stroke="#A855F7"
                                        fill="url(#evtGradient)"
                                        strokeWidth={2}
                                    />
                                    <defs>
                                        <linearGradient id="evtGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#A855F7" stopOpacity={0.8}/>
                                            <stop offset="95%" stopColor="#A855F7" stopOpacity={0.1}/>
                                        </linearGradient>
                                    </defs>
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                                            border: 'none',
                                            borderRadius: '8px',
                                            color: 'white'
                                        }}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                        <p className="text-gray-300 text-sm mt-2">Extreme Value Theory distribution</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;