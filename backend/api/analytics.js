const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware');


// =============================
// 📊 Dépenses 7 derniers jours
// =============================
/*router.get('/daily-chart', auth, async (req, res) => {
    try {
        const stats = await db.query(
            `
            SELECT 
                TO_CHAR(t.created_at, 'DD Mon') as date,
                SUM(ABS(t.amount)) as total
            FROM transactions t
            JOIN accounts a ON t.account_id = a.id
            WHERE a.user_id = $1
              AND t.amount < 0
              AND t.created_at >= current_date - interval '7 days'
            GROUP BY DATE(t.created_at)
            ORDER BY DATE(t.created_at)
            `,
            [req.user.id]
        );

        res.json(stats.rows);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur graphique", details: err.message });
    }
});*/


router.get('/daily-chart', auth, async (req, res) => {
    try {
        const stats = await db.query(
            `
            SELECT 
                DATE_TRUNC('day', t.created_at) as date_brute,
                TO_CHAR(t.created_at, 'DD Mon') as date,
                SUM(ABS(t.amount)) as total
            FROM transactions t
            JOIN accounts a ON t.account_id = a.id
            WHERE a.user_id = $1
              AND t.amount < 0
              AND t.created_at >= current_date - interval '7 days'
            GROUP BY DATE_TRUNC('day', t.created_at), TO_CHAR(t.created_at, 'DD Mon')
            ORDER BY date_brute ASC
            `,
            [req.user.id]
        );

        res.json(stats.rows);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur graphique", details: err.message });
    }
});

// =============================
// 🚨 Alertes grosses dépenses
// =============================
router.get('/alerts', auth, async (req, res) => {
    try {
        const alerts = await db.query(
            `
            SELECT t.*
            FROM transactions t
            JOIN accounts a ON t.account_id = a.id
            WHERE a.user_id = $1
              AND ABS(t.amount) > 50000
            ORDER BY t.created_at DESC
            `,
            [req.user.id]
        );

        res.json(alerts.rows);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur alertes" });
    }
});

module.exports = router;
