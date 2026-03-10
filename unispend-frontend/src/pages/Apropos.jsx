import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function Apropos({ setCurrentPage }) {
  return (
    <div>
      <Navbar setCurrentPage={setCurrentPage} />
      <section className="apropos">
        <h1>À propos de UniSpend</h1>
        <p>
          UniSpend est une application conçue pour aider les étudiants à gérer leurs dépenses 
          de manière simple et efficace.
        </p>
        <h2>Nos valeurs</h2>
        <ul>
          <li>Sécurité de vos données</li>
          <li>Transparence totale</li>
          <li>Simplicité d'utilisation</li>
        </ul>
      </section>
      <Footer />
    </div>
  );
}

export default Apropos;