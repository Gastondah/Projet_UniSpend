/*import React, { useState } from 'react';
import { loginUser } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await loginUser({ email, password });
            // On enregistre le token dans le navigateur
            localStorage.setItem('token', data.token);
            // On redirige vers le dashboard
            navigate('/dashboard');
        } catch (err) {
            setError('Email ou mot de passe incorrect');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2 italic">UniSpend</h1>
                    <p className="text-blue-100">Connectez-vous à votre espace financier</p>
                </div>

                {error && <p className="bg-red-500/20 text-red-200 p-3 rounded-lg mb-4 text-center">{error}</p>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <input 
                            type="email" 
                            placeholder="Email"
                            className="w-full p-4 rounded-xl bg-white/20 border border-white/10 text-white placeholder-blue-200 outline-none focus:ring-2 focus:ring-blue-400"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <input 
                            type="password" 
                            placeholder="Mot de passe"
                            className="w-full p-4 rounded-xl bg-white/20 border border-white/10 text-white placeholder-blue-200 outline-none focus:ring-2 focus:ring-blue-400"
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    
                    <button 
                        type="submit"
                        className="w-full bg-blue-500 hover:bg-blue-400 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg"
                    >
                        Se connecter
                    </button>
                </form>

                <p className="text-center text-blue-200 mt-6 text-sm">
                    Pas encore de compte ? <span className="text-white cursor-pointer underline">Créer mon compte</span>
                </p>
            </div>
        </div>
    );
};

export default Login;*/


import React, { useState } from 'react';
import { loginUser } from '../services/api';
import { useNavigate, Link } from 'react-router-dom'; // Ajout de Link

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false); // Pour savoir si ça charge
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            const data = await loginUser({ email, password });
            localStorage.setItem('token', data.token);
            console.log("Connexion réussie ! Token stocké.");
            navigate('/connect-accounts'); // Redirige vers la page de connexion des comptes
        } catch (err) {
            setError('Email ou mot de passe incorrect');
            console.error("Erreur de connexion :", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#1a2a6c] to-[#1e3a8a] flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl w-full max-w-md border border-white/20">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2 italic tracking-wider">UniSpend</h1>
                    <p className="text-blue-200/80">Visualisez vos finances en temps réel</p>
                </div>

                {error && (
                    <div className="bg-red-500/20 border border-red-500/50 text-red-100 p-3 rounded-xl mb-6 text-center text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Label Email */}
                    <div className="space-y-2">
                        <label className="text-blue-100 text-sm ml-1">Adresse Email</label>
                        <input 
                            type="email" 
                            placeholder="nom@exemple.com"
                            className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-blue-300/50 outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    {/* Label Mot de passe */}
                    <div className="space-y-2">
                        <label className="text-blue-100 text-sm ml-1">Mot de passe</label>
                        <input 
                            type="password" 
                            placeholder="••••••••"
                            className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-blue-300/50 outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    
                    <button 
                        type="submit"
                        disabled={loading}
                        className={`w-full ${loading ? 'bg-blue-700' : 'bg-blue-600 hover:bg-blue-500'} text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-900/20 mt-4`}
                    >
                        {loading ? 'Connexion en cours...' : 'Se connecter'}
                    </button>
                </form>

                <p className="text-center text-blue-200 mt-8 text-sm">
                    Pas encore de compte ?{' '}
                    <Link to="/register" className="text-white font-semibold hover:underline decoration-blue-400">
                        Créer mon compte
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
