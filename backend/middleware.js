const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    // On récupère le jeton (token) envoyé par le site web
     const authHeader = req.header('Authorization');

    if (!authHeader) {
        return res.status(401).json({ msg: 'Pas de jeton, accès refusé' });
    }

    const token = authHeader.split(' ')[1]; // enlève "Bearer "
    try {
        // On vérifie si le jeton est valide
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // On ajoute l'ID de l'utilisateur à la requête pour que le serveur 
        // sache QUI demande ses transactions
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Jeton non valide' });
    }
};