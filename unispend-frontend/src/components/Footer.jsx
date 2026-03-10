import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>UniSpend</h3>
          <p>Votre plateforme de gestion de dépenses universitaires</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>Liens rapides</h4>
          <ul>
            <li><a href="#accueil">Accueil</a></li>
            <li><a href="#connexion">Connexion</a></li>
            <li><a href="#apropos">À propos</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Suivi des dépenses</a></li>
            <li><a href="#">Analyse budgétaire</a></li>
            <li><a href="#">Rapports mensuels</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <ul>
            <li>📧 support@unispend.com</li>
            <li>📱 +237 6XX XXX XXX</li>
            <li>📍 Yaoundé, Cameroun</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 UniSpend. Tous droits réservés.</p>
        <div className="footer-links">
          <a href="#">Politique de confidentialité</a>
          <a href="#">Conditions d'utilisation</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
