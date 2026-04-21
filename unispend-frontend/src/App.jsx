/*import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register'; // <-- IL MANQUAIT CETTE LIGNE !
import ConnectAccounts from './pages/ConnectAccounts';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Par défaut, si aucune route ne correspond, on redirige vers /login *}
        <Route path="*" element={<Navigate to="/login" />} />
        
        {/* On ajoutera la route /dashboard ici juste après *}
        <Route path="/connect-accounts" element={<ConnectAccounts />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;*/



import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Onboarding from './pages/Onboarding'; // Importe ton composant Onboarding
import Login from './pages/Login';
import Register from './pages/Register';
import ConnectAccounts from './pages/ConnectAccounts';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Première étape : Onboarding */}
        <Route path="/" element={<Onboarding onNext={() => window.location.href='/login'} />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/connect-accounts" element={<ConnectAccounts />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Redirection si l'URL est inconnue */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;