import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Accueil({ setCurrentPage }) {
  return (
    <div>
      <Navbar setCurrentPage={setCurrentPage} />
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1>Bienvenue sur UniSpend</h1>
            <p>Visualisez toutes vos dépenses en un seul endroit</p>
            <h2>Sécurisé - Transparent - Simple</h2>
            <button onClick={() => setCurrentPage('connexion')} className="cta-button">
              Commencer
            </button>
          </div>
          <div className="hero-image">
            <img src="/depenses.png.jpg" alt="Illustration des dépenses" />
          </div>
        </div>
      </section>
      <section className="features">
        <div className="features-container">
          <div className="features-content">
            <h2>Transaction en temps réel dans toutes vos institutions financières</h2>
            <p>UniSpend vous permet de suivre toutes vos dépenses en un seul endroit. Connectez vos comptes bancaires, ajoutez vos dépenses manuellement, et visualisez vos dépenses par catégorie.</p>
          </div>
          <div className="features-image">
            <img src="/historique.jpg" alt="Illustration des transactions" />
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Accueil;