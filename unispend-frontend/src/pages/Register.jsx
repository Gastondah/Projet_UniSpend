import React, { useState } from 'react';
import { registerUser } from '../services/api';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        type: 'Particulier' // Valeur par défaut du prototype
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const data = await registerUser(formData);
            localStorage.setItem('token', data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.msg || 'Erreur lors de l\'inscription');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#1a2a6c] to-[#1e3a8a] flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl w-full max-w-md border border-white/20">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2 italic tracking-wider">UniSpend</h1>
                    <p className="text-blue-200/80">Créez votre compte financier</p>
                </div>

                {error && <div className="bg-red-500/20 border border-red-500/50 text-red-100 p-3 rounded-xl mb-6 text-center text-sm">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-blue-100 text-xs ml-1">Nom complet</label>
                        <input 
                            type="text" 
                            placeholder="Mègbéhou Gaston"
                            className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-blue-300/50 outline-none focus:ring-2 focus:ring-blue-400"
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            required
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-blue-100 text-xs ml-1">Email</label>
                        <input 
                            type="email" 
                            placeholder="gaston@exemple.com"
                            className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-blue-300/50 outline-none focus:ring-2 focus:ring-blue-400"
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            required
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-blue-100 text-xs ml-1">Mot de passe</label>
                        <input 
                            type="password" 
                            placeholder="••••••••"
                            className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-blue-300/50 outline-none focus:ring-2 focus:ring-blue-400"
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                            required
                        />
                    </div>

                    {/* Sélecteur Type (comme sur ton image) */}
                    <div className="flex justify-center gap-6 py-2">
                        <label className="flex items-center text-white cursor-pointer gap-2">
                            <input type="radio" name="type" value="Particulier" defaultChecked onChange={(e) => setFormData({...formData, type: e.target.value})} className="accent-blue-400"/>
                            <span className="text-sm">Particulier</span>
                        </label>
                        <label className="flex items-center text-white cursor-pointer gap-2">
                            <input type="radio" name="type" value="Entreprise" onChange={(e) => setFormData({...formData, type: e.target.value})} className="accent-blue-400"/>
                            <span className="text-sm">Entreprise</span>
                        </label>
                    </div>
                    
                    <button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg mt-2"
                    >
                        {loading ? 'Création...' : 'Créer mon compte'}
                    </button>
                </form>

                <p className="text-center text-blue-200 mt-6 text-sm">
                    Déjà inscrit ? <Link to="/login" className="text-white font-semibold hover:underline">Se connecter</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;