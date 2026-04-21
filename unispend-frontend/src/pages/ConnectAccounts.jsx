import React from 'react';
import { useNavigate } from 'react-router-dom';

const ConnectAccounts = () => {
    const navigate = useNavigate();

    const providers = [
        { name: 'Banques', icon: '🏦', color: 'bg-blue-600' },
        { name: 'Mobile Money', icon: '📲', color: 'bg-yellow-500' },
        { name: 'Microfinance', icon: '🏛️', color: 'bg-green-600' },
        { name: 'Cartes & Paiements', icon: '💳', color: 'bg-gray-800' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#1a2a6c] to-[#1e3a8a] flex items-center justify-center p-6">
            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-2xl w-full max-w-lg border border-white/20">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-white mb-2">Connectez vos comptes financiers</h2>
                    <div className="flex justify-center gap-1">
                        <span className="h-1 w-1 bg-white rounded-full"></span>
                        <span className="h-1 w-1 bg-white rounded-full"></span>
                        <span className="h-1 w-1 bg-white rounded-full"></span>
                    </div>
                </div>

                <div className="space-y-4">
                    {providers.map((item, index) => (
                        <div key={index} className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className={`${item.color} w-10 h-10 rounded-lg flex items-center justify-center text-xl shadow-inner`}>
                                    {item.icon}
                                </div>
                                <span className="font-semibold text-slate-700">{item.name}</span>
                            </div>
                            <button 
                                onClick={() => alert(`Connexion à ${item.name} bientôt disponible`)}
                                className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
                            >
                                Connecter
                            </button>
                        </div>
                    ))}
                </div>

                <button 
                    onClick={() => navigate('/dashboard')}
                    className="w-full mt-8 py-4 bg-white/20 hover:bg-white/30 text-white font-bold rounded-2xl border border-white/30 transition-all"
                >
                    Accéder au Dashboard →
                </button>
            </div>
        </div>
    );
};

export default ConnectAccounts;