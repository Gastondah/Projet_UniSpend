/*const express = require('express');
const db = require('./db');
const router = express.Router();

// Route pour lier un nouveau compte (ex: Orange Money)
router.post('/link-account', async (req, res) => {
    const { userId, provider, externalToken } = req.body;

    try {
        // On enregistre le lien entre l'utilisateur et l'institution
        const newAccount = await db.query(
            "INSERT INTO accounts (user_id, provider_name, external_id, balance) VALUES ($1, $2, $3, $4) RETURNING *",
            [userId, provider, externalToken, 0.00]
        );

        // ICI : On appellerait l'API de l'agrégateur pour récupérer le solde actuel
        // const currentBalance = await aggregator.getBalance(externalToken);
        
        res.status(201).json({ 
            message: `Compte ${provider} lié avec succès !`,
            account: newAccount.rows[0] 
        });
    } catch (err) {
        res.status(500).json({ error: "Impossible de lier le compte" });
    }
});

module.exports = router;*/

const express = require('express');
const router = express.Router();
const db = require('./db');
const auth = require('./middleware');

router.post('/link', auth, async (req, res) => {
    const { provider_name, initial_balance } = req.body;

    try {
        const newAccount = await db.query(
            `INSERT INTO accounts (user_id, provider_name, balance)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [req.user.id, provider_name, initial_balance || 0]
        );

        res.status(201).json({
            message: "Compte lié avec succès !",
            account: newAccount.rows[0]
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de la connexion du compte" });
    }
});

module.exports = router;
