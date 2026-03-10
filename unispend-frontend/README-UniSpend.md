# UniSpend - Plateforme de Gestion de Dépenses Universitaires

Une application web moderne conçue pour aider les étudiants à gérer leurs dépenses de manière simple, sécurisée et transparente.

## 🚀 Fonctionnalités

- **Tableau de bord intuitif** - Visualisez toutes vos dépenses en un seul endroit
- **Suivi en temps réel** - Transactions synchronisées avec vos institutions financières
- **Analyse budgétaire** - Catégorisation automatique des dépenses
- **Rapports détaillés** - Exportez vos données en PDF ou Excel
- **Interface responsive** - Accessible sur desktop, tablette et mobile
- **Sécurité renforcée** - Chiffrement des données sensibles

## 🛠️ Technologies Utilisées

### Frontend
- **React 19.2.0** - Framework JavaScript moderne
- **Vite 7.3.1** - Build tool ultra-rapide
- **TailwindCSS 4.2.1** - Framework CSS utilitaire
- **JavaScript ES6+** - Syntaxe moderne et performante

### Développement
- **ESLint** - Linting et qualité de code
- **PostCSS** - Transformation CSS optimisée
- **Git** - Contrôle de version

## 📋 Prérequis

- Node.js 18.0 ou supérieur
- npm 9.0 ou supérieur
- Navigateur moderne (Chrome, Firefox, Safari, Edge)

## 🚀 Installation

1. **Clonez le repository**
   ```bash
   git clone https://github.com/votre-username/unispend-frontend.git
   cd unispend-frontend
   ```

2. **Installez les dépendances**
   ```bash
   npm install
   ```

3. **Démarrez le serveur de développement**
   ```bash
   npm run dev
   ```

4. **Ouvrez votre navigateur**
   ```
   http://localhost:5173
   ```

## 📁 Structure du Projet

```
unispend-frontend/
├── public/                 # Fichiers statiques
│   ├── depenses.png.jpg    # Image d'illustration
│   └── historique.jpg      # Image des transactions
├── src/
│   ├── components/         # Composants réutilisables
│   │   ├── Navbar.jsx      # Barre de navigation
│   │   └── Footer.jsx      # Pied de page
│   ├── pages/             # Pages de l'application
│   │   ├── Accueil.jsx     # Page d'accueil
│   │   ├── Connexion.jsx   # Page de connexion
│   │   └── Apropos.jsx     # Page à propos
│   ├── App.jsx            # Composant principal
│   ├── main.jsx           # Point d'entrée
│   ├── App.css            # Styles globaux
│   └── index.css          # Styles de base
├── package.json           # Configuration du projet
├── vite.config.js         # Configuration Vite
└── README.md             # Documentation
```

## 🎨 Design et Style

### Palette de Couleurs
- **Bleu principal** : `#1e3a8a` → `#1e40af` (gradient)
- **Bleu navbar** : `#2563eb`
- **Vert actions** : `#10b981` → `#059669` (hover)
- **Texte blanc** : `rgba(255, 255, 255, 0.9)`
- **Texte gris** : `#4b5563`

### Typographie
- **Famille** : -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto'
- **Titres** : 3rem → 1rem (hiérarchie responsive)
- **Corps** : 1.2rem avec line-height 1.6

## 🚀 Scripts Disponibles

```bash
# Démarrer le serveur de développement
npm run dev

# Build pour production
npm run build

# Linter du code
npm run lint

# Prévisualiser le build de production
npm run preview
```

## 📱 Navigation

L'application utilise une navigation interne avec React state :

- **Accueil** - Page principale avec présentation
- **Connexion** - Formulaire d'authentification
- **À propos** - Informations sur UniSpend

## 🔒 Sécurité

- Validation des formulaires côté client
- Placeholder sécurisés pour les champs sensibles
- Prévention des soumissions multiples
- HTTPS recommandé pour la production

## 🌐 Déploiement

### Build de Production
```bash
npm run build
```

Les fichiers générés dans `dist/` sont prêts pour le déploiement sur :
- Vercel
- Netlify
- GitHub Pages
- Tout serveur web statique

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -am 'Ajout nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT - voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 👥 Auteurs

- **[Votre Nom]** - *Développeur principal* - [votre-email@exemple.com]

## 📞 Contact

- **Email** : support@unispend.com
- **Téléphone** : +237 6XX XXX XXX
- **Localisation** : Yaoundé, Cameroun

---

⭐ **Merci d'utiliser UniSpend !** 

*Gérez vos dépenses intelligemment, concentrez-vous sur vos études.*
