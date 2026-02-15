/*const express = require('express');
const db = require('./db');
const router = express.Router();

// Cette route sera appelée par Orange, Wave ou une Banque
router.post('/webhook/receive', async (req, res) => {
    // . VERIFICATION DE SECURITÉ
        // (Ici, on pourrait vérifier une signature ou un token pour s'assurer que la requête vient bien de l'institution financière)
        const signature = req.headers['x-provider-signature'];
        if (signature !== process.env.EXTERNAL_PROVIDER_SECRET) {
            return res.status(401).send("Non autorisé");
        }
    // Les données envoyées par l'institution financière
    const { external_account_id, amount, category, label, location } = req.body;

    try {
        // 1. On cherche à quel utilisateur appartient ce compte externe
        const account = await db.query(
            "SELECT id, user_id FROM accounts WHERE external_id = $1", 
            [external_account_id]
        );

        if (account.rows.length > 0) {
            const accId = account.rows[0].id;

            // 2. On enregistre la transaction automatiquement
            await db.query(
                "INSERT INTO transactions (account_id, amount, category, label, location) VALUES ($1, $2, $3, $4, $5)",
                [accId, amount, category, label, location]
            );

            // 3. Mise à jour du solde en temps réel
            await db.query(
                "UPDATE accounts SET balance = balance + $1 WHERE id = $2",
                [amount, accId]
            );
            console.log(`Transaction de ${amount} FCFA synchronisée pour le compte ${external_account_id}`);
            res.status(200).send("Transaction synchronisée 🚀");
        }
    } catch (err) {
        console.error(err);
        res.status(500).send("Erreur de synchronisation");
    }
});

module.exports = router;*/

const express = require('express');
const router = express.Router();
const db = require('./db');
const auth = require('./middleware');

const autoCategory = (label, type) => {
    const text = label.toUpperCase();

    if (text.includes('RETRAIT') || text.includes('AGENT')) return 'Retrait / Espèces';
    if (text.includes('RESTAURANT') || text.includes('EAT')) return 'Alimentation';
    if (text.includes('TOTAL') || text.includes('TAXI')) return 'Transport';
    if (text.includes('SENELEC') || text.includes('LOYER')) return 'Factures';
    if (type === 'Transfert') return 'Transfert';
    if (text.includes('SALAIRE')) return 'Salaire';

    return 'Autres';
};

router.post('/sync', auth, async (req, res) => {
    const { amount, label, type, account_id } = req.body;

    try {
        const category = autoCategory(label, type);

        // ✅ uniquement colonnes existantes
        const result = await db.query(
            `INSERT INTO transactions (account_id, amount, label, category)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [account_id, amount, label, category]
        );

        await db.query(
            "UPDATE accounts SET balance = balance + $1 WHERE id = $2",
            [amount, account_id]
        );

        res.status(201).json(result.rows[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur de synchronisation" });
    }
});

module.exports = router;
