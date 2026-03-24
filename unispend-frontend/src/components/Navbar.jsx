import React from 'react';

function Navbar({ setCurrentPage }) {
  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h1>UniSpend</h1>
      </div>
      <ul className="nav-links">
        <li><button onClick={() => handleNavigation('accueil')} className="nav-button">Accueil</button></li>
        <li><button onClick={() => handleNavigation('connexion')} className="nav-button">Connexion</button></li>
        <li><button onClick={() => handleNavigation('inscription')} className="nav-button">Inscription</button></li>
        <li><button onClick={() => handleNavigation('apropos')} className="nav-button">À propos</button></li>
      </ul>
    </nav>
  );
}

export default Navbar;