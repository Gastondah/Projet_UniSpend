import { useState } from 'react'
import Accueil from './pages/Accueil.jsx'
import Connexion from './pages/Connexion.jsx'
import Apropos from './pages/Apropos.jsx'
import Inscription from './pages/Inscription.jsx'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('accueil')

  const renderPage = () => {
    switch(currentPage) {
      case 'accueil':
        return <Accueil setCurrentPage={setCurrentPage} />
      case 'connexion':
        return <Connexion setCurrentPage={setCurrentPage} />
      case 'inscription':
        return <Inscription setCurrentPage={setCurrentPage} />
      case 'apropos':
        return <Apropos setCurrentPage={setCurrentPage} />
      default:
        return <Accueil setCurrentPage={setCurrentPage} />
    }
  }

  return (
    <div className="app">
      {renderPage()}
    </div>
  )
}

export default App
