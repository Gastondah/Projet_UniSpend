/*const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware'); // Ton garde-fou créé précédemment

router.get('/summary', auth, async (req, res) => {
    try {
        // 1. Calcul du Solde Total (Somme de tous les comptes de l'utilisateur)
        const totalBalance = await db.query(
            "SELECT SUM(balance) as total FROM accounts WHERE user_id = $1",
            [req.user.id]
        );

        // 2. Récupération des dernières transactions (comme la liste sur ton image)
        const recentTransactions = await db.query(`
            SELECT t.*
            FROM transactions t
            JOIN accounts a ON t.account_id = a.id
            WHERE a.user_id = $1
            ORDER BY t.created_at DESC
            LIMIT 5`, 
            [req.user.id]
        );

        const total = totalBalance.rows[0].total ?? 0;

        res.json({
            soldeTotal:  Number(total),/*totalBalance.rows[0].total || 0,/
            devise: "FCFA",
            transactions: recentTransactions.rows || []
        });
    } /*catch (err) {
        res.status(500).send("Erreur lors de la récupération du dashboard");
    }/catch (err) {
        console.error("ERREUR DASHBOARD:", err);
        res.status(500).send(err.message);
    }
});

module.exports = router;*/

const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware');

router.get('/summary', auth, async (req, res) => {
    try {

        // A. Solde total
        const total = await db.query(
            "SELECT COALESCE(SUM(balance),0) as total FROM accounts WHERE user_id = $1",
            [req.user.id]
        );

        // B. Stats par catégorie (jointure)
        const stats = await db.query(
            `SELECT t.category, SUM(ABS(t.amount)) as montant
             FROM transactions t
             JOIN accounts a ON t.account_id = a.id
             WHERE a.user_id = $1
             AND t.amount < 0
             AND t.created_at >= date_trunc('month', current_date)
             GROUP BY t.category`,
            [req.user.id]
        );

        // C. Historique
        const history = await db.query(
            `SELECT t.*
             FROM transactions t
             JOIN accounts a ON t.account_id = a.id
             WHERE a.user_id = $1
             ORDER BY t.created_at DESC
             LIMIT 10`,
            [req.user.id]
        );

        res.json({
            soldeTotal: total.rows[0].total,
            statsCategories: stats.rows,
            recentTransactions: history.rows
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur de récupération du dashboard" });
    }
});

module.exports = router;
