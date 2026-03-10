import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function Connexion({ setCurrentPage }) {
  return (
    <div>
      <Navbar setCurrentPage={setCurrentPage} />
      <section className="connexion">
        <h1>Connexion</h1>
        <form onSubmit={(e) => e.preventDefault()}>
          <div>
            <label>Email:</label>
            <input type="email" placeholder="Entrez votre email" required />
          </div>
          <div>
            <label>Mot de passe:</label>
            <input type="password" placeholder="Entrez votre mot de passe" required />
          </div>
          <button type="submit">Se connecter</button>
        </form>
      </section>
      <Footer />
    </div>
  );
}

export default Connexion;