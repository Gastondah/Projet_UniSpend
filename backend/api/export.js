const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware');

router.get('/report', auth, async (req, res) => {
    try {

        const reportData = await db.query(
            `
            SELECT 
                t.created_at as date,
                t.label,
                t.amount,
                t.category,
                a.provider_name
            FROM transactions t
            JOIN accounts a ON t.account_id = a.id
            WHERE a.user_id = $1
            ORDER BY t.created_at DESC
            `,
            [req.user.id]
        );

        res.json({
            user: req.user.id,
            generatedAt: new Date(),
            data: reportData.rows
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur génération rapport" });
    }
});

module.exports = router;
