const express = require('express');
const bcrypt = require('bcrypt'); // Pour crypter les mots de passe
const router = express.Router();
const db = require('./db'); // On importe  la connexion à la base de données (db)
const jwt = require('jsonwebtoken');

// ROUTE : Créer un compte (Particulier ou Entreprise)
router.post('/register', async (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: "Le corps de la requête est vide. Vérifiez le format JSON." });
    }
    const { email, password, type } = req.body;
    if (!email || !password || !type) {
        return res.status(400).json({ error: "Email, mot de passe et type d'utilisateur sont requis." });
    }

    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insertion réelle dans PostgreSQL
        const newUser = await db.query(
            "INSERT INTO users (email, password_hash, account_type) VALUES ($1, $2, $3) RETURNING *",
            [email, hashedPassword, type]
        );

        res.status(201).json({ message: "Utilisateur créé !", user: newUser.rows[0].email });
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Erreur serveur lors de l'enregistrement");
    }
});


// ROUTE : Connexion (Login)
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        // 1. Vérifier si l'utilisateur existe
        const user = await db.query("SELECT * FROM users WHERE email = $1", [email]);
        if (user.rows.length === 0) return res.status(400).json({ error: "Utilisateur non trouvé" });

        // 2. Vérifier le mot de passe
        const isMatch = await bcrypt.compare(password, user.rows[0].password_hash);
        if (!isMatch) return res.status(400).json({ error: "Mot de passe incorrect" });

        // 3. Créer et envoyer le Token JWT
        const token = jwt.sign({ user: { id: user.rows[0].id } }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    } catch (err) {
        res.status(500).send("Erreur serveur");
    }
});


module.exports = router;