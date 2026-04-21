import React, { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function Inscription({ setCurrentPage }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    university: '',
    fieldOfStudy: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const universities = [
    'Université de Yaoundé I',
    'Université de Yaoundé II',
    'Université de Douala',
    'Université de Buéa',
    'Université de Ngaoundéré',
    'Université de Maroua',
    'Université de Dschang',
    'Université de Bamenda',
    'Autre'
  ];

  const fieldsOfStudy = [
    'Informatique',
    'Génie Civil',
    'Médecine',
    'Droit',
    'Économie',
    'Sciences Politiques',
    'Lettres et Sciences Humaines',
    'Sciences Exactes',
    'Gestion',
    'Communication',
    'Autre'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
    setSuccess('');
  };

  const validateForm = () => {
    if (!formData.agreeTerms) {
      setError('Vous devez accepter les conditions d\'utilisation');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return false;
    }
    if (formData.password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères');
      return false;
    }
    if (!formData.email.includes('@')) {
      setError('Veuillez entrer une adresse email valide');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Appel API backend réel
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          dateOfBirth: formData.dateOfBirth,
          university: formData.university,
          fieldOfStudy: formData.fieldOfStudy,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Compte créé avec succès! Redirection...');
        // Stocker le token et les infos utilisateur
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        // Rediriger après 2 secondes
        setTimeout(() => {
          setCurrentPage('accueil');
        }, 2000);
      } else {
        setError(data.message || 'Erreur lors de l\'inscription');
      }
    } catch (err) {
      setError('Erreur de connexion. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar setCurrentPage={setCurrentPage} />
      <section className="inscription">
        <div className="inscription-container">
          <div className="form-header">
            <h1>🎓 Créer votre compte UniSpend</h1>
            <p>Inscrivez-vous pour commencer à gérer vos dépenses étudiantes</p>
          </div>

          {error && (
            <div className="error-message">
              ⚠️ {error}
            </div>
          )}
          
          {success && (
            <div className="success-message">
              ✅ {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-section">
              <h3>👤 Informations personnelles</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fullName">Nom complet*:</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Jean Dupont"
                    required
                    disabled={loading}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email*:</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jean.dupont@email.com"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Téléphone:</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+237 6XX XXX XXX"
                    disabled={loading}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="dateOfBirth">Date de naissance*:</label>
                  <input
                    type="date"
                    id="dateOfBirth"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>🎓 Informations académiques</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="university">Université*:</label>
                  <select
                    id="university"
                    name="university"
                    value={formData.university}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  >
                    <option value="">Sélectionnez votre université</option>
                    {universities.map(uni => (
                      <option key={uni} value={uni}>{uni}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="fieldOfStudy">Filière*:</label>
                  <select
                    id="fieldOfStudy"
                    name="fieldOfStudy"
                    value={formData.fieldOfStudy}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  >
                    <option value="">Sélectionnez votre filière</option>
                    {fieldsOfStudy.map(field => (
                      <option key={field} value={field}>{field}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>🔐 Sécurité</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="password">Mot de passe*:</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min. 8 caractères"
                    required
                    disabled={loading}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirmer le mot de passe*:</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Répétez le mot de passe"
                    required
                    disabled={loading}
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  <span>J'accepte les <a href="#" className="terms-link">conditions d'utilisation</a> et la <a href="#" className="terms-link">politique de confidentialité</a></span>
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? '🔄 Inscription en cours...' : '🚀 Créer mon compte'}
              </button>
            </div>
          </form>
          
          <div className="login-link">
            <p>Déjà un compte? <button onClick={() => setCurrentPage('connexion')} className="link-btn">Connectez-vous</button></p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Inscription;
