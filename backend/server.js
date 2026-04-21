const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
const authRoutes = require('./auth'); // Ajoute ça en haut
const dashboardRoutes = require('./api/dashboard');
app.use(express.json()); // Pour que l'app comprenne le format JSON
app.use('/api/auth', authRoutes); // Ajoute ça pour utiliser les routes d'authentification
app.use('/api/connectors', require('./connectors')); // Routes pour connecter les comptes externes
app.use('/api/transactions', require('./transactions')); // Routes pour les transactions synchronisées
app.use('/api/dashboard', dashboardRoutes); // <--- C'est cette ligne qui manque !
app.use('/api/analytics', require('./api/analytics'));
app.use('/api/export', require('./api/export'));

// Route de test pour voir si ça marche
app.get('/', (req, res) => {
    res.send("Le serveur UniSpend est en marche ! ");
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});

