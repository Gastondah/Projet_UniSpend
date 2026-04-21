# 📚 Documentation API Backend UniSpend

## 🔗 Endpoints Disponibles

### 📝 **Authentification**

#### `POST /api/auth/register`
**Description** : Création d'un nouvel utilisateur

**Headers** :
```
Content-Type: application/json
```

**Body** :
```json
{
  "fullName": "Jean Dupont",
  "email": "jean.dupont@email.com",
  "phone": "+237 6XX XXX XXX",
  "dateOfBirth": "2000-01-15",
  "university": "Université de Yaoundé I",
  "fieldOfStudy": "Informatique",
  "password": "password123"
}
```

**Réponse Succès (201)** :
```json
{
  "success": true,
  "message": "Utilisateur créé avec succès",
  "token": "jwt-token-here",
  "user": {
    "id": 1,
    "fullName": "Jean Dupont",
    "email": "jean.dupont@email.com",
    "phone": "+237 6XX XXX XXX",
    "dateOfBirth": "2000-01-15",
    "university": "Université de Yaoundé I",
    "fieldOfStudy": "Informatique",
    "role": "user",
    "createdAt": "2024-03-15T10:30:00.000Z"
  }
}
```

**Réponse Erreur (400)** :
```json
{
  "success": false,
  "message": "Cet email est déjà utilisé"
}
```

---

#### `POST /api/auth/login`
**Description** : Connexion d'un utilisateur existant

**Headers** :
```
Content-Type: application/json
```

**Body** :
```json
{
  "email": "jean.dupont@email.com",
  "password": "password123"
}
```

**Réponse Succès (200)** :
```json
{
  "success": true,
  "message": "Connexion réussie",
  "token": "jwt-token-here",
  "user": {
    "id": 1,
    "fullName": "Jean Dupont",
    "email": "jean.dupont@email.com",
    "university": "Université de Yaoundé I",
    "fieldOfStudy": "Informatique",
    "role": "user" // ou "admin"
  }
}
```

**Réponse Erreur (401)** :
```json
{
  "success": false,
  "message": "Email ou mot de passe incorrect"
}
```

---

### 💰 **Transactions Utilisateur**

#### `GET /api/transactions`
**Description** : Récupérer les transactions de l'utilisateur connecté

**Headers** :
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Réponse Succès (200)** :
```json
{
  "success": true,
  "transactions": [
    {
      "id": 1,
      "amount": 2500,
      "category": "Alimentation",
      "description": "Déjeuner au restaurant",
      "date": "2024-03-15",
      "paymentMethod": "Mobile Money",
      "userId": 1,
      "createdAt": "2024-03-15T12:30:00.000Z"
    },
    {
      "id": 2,
      "amount": 1500,
      "category": "Transport",
      "description": "Transport en commun",
      "date": "2024-03-14",
      "paymentMethod": "Espèces",
      "userId": 1,
      "createdAt": "2024-03-14T10:15:00.000Z"
    }
  ]
}
```

---

#### `POST /api/transactions`
**Description** : Ajouter une nouvelle transaction

**Headers** :
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body** :
```json
{
  "amount": 2500,
  "category": "Alimentation",
  "description": "Déjeuner au restaurant",
  "date": "2024-03-15",
  "paymentMethod": "Mobile Money"
}
```

**Réponse Succès (201)** :
```json
{
  "success": true,
  "message": "Transaction ajoutée avec succès",
  "transaction": {
    "id": 3,
    "amount": 2500,
    "category": "Alimentation",
    "description": "Déjeuner au restaurant",
    "date": "2024-03-15",
    "paymentMethod": "Mobile Money",
    "userId": 1,
    "createdAt": "2024-03-15T14:45:00.000Z"
  }
}
```

---

#### `DELETE /api/transactions/:id`
**Description** : Supprimer une transaction

**Headers** :
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Réponse Succès (200)** :
```json
{
  "success": true,
  "message": "Transaction supprimée avec succès"
}
```

---

### 🔐 **Backoffice Admin**

#### `GET /api/admin/stats`
**Description** : Statistiques globales pour l'admin

**Headers** :
```
Authorization: Bearer {admin-token}
Content-Type: application/json
```

**Réponse Succès (200)** :
```json
{
  "success": true,
  "stats": {
    "totalUsers": 150,
    "totalTransactions": 1250,
    "totalAmount": 2500000,
    "todayTransactions": 25
  }
}
```

---

#### `GET /api/admin/users`
**Description** : Liste de tous les utilisateurs

**Headers** :
```
Authorization: Bearer {admin-token}
Content-Type: application/json
```

**Réponse Succès (200)** :
```json
{
  "success": true,
  "users": [
    {
      "id": 1,
      "fullName": "Jean Dupont",
      "email": "jean.dupont@email.com",
      "university": "Université de Yaoundé I",
      "fieldOfStudy": "Informatique",
      "role": "user",
      "createdAt": "2024-03-15T10:30:00.000Z"
    }
  ]
}
```

---

#### `GET /api/admin/transactions`
**Description** : Toutes les transactions (admin)

**Headers** :
```
Authorization: Bearer {admin-token}
Content-Type: application/json
```

**Réponse Succès (200)** :
```json
{
  "success": true,
  "transactions": [
    {
      "id": 1,
      "amount": 2500,
      "category": "Alimentation",
      "description": "Déjeuner au restaurant",
      "date": "2024-03-15",
      "paymentMethod": "Mobile Money",
      "userName": "Jean Dupont",
      "userEmail": "jean.dupont@email.com",
      "createdAt": "2024-03-15T12:30:00.000Z"
    }
  ]
}
```

---

#### `DELETE /api/admin/users/:id`
**Description** : Supprimer un utilisateur (admin)

**Headers** :
```
Authorization: Bearer {admin-token}
Content-Type: application/json
```

**Réponse Succès (200)** :
```json
{
  "success": true,
  "message": "Utilisateur supprimé avec succès"
}
```

---

#### `DELETE /api/admin/transactions/:id`
**Description** : Supprimer une transaction (admin)

**Headers** :
```
Authorization: Bearer {admin-token}
Content-Type: application/json
```

**Réponse Succès (200)** :
```json
{
  "success": true,
  "message": "Transaction supprimée avec succès"
}
```

---

## 🗄️ **Structure Base de Données**

### **Table Users**
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  fullName VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  dateOfBirth DATE,
  university VARCHAR(255),
  fieldOfStudy VARCHAR(255),
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### **Table Transactions**
```sql
CREATE TABLE transactions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  amount DECIMAL(10,2) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  date DATE NOT NULL,
  paymentMethod VARCHAR(50),
  userId INT NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

---

## 🔧 **Validation et Sécurité**

### **Validation Inscription**
- `fullName` : requis, min 2 caractères
- `email` : requis, format email valide, unique
- `password` : requis, min 8 caractères
- `university` : requis si étudiant
- `fieldOfStudy` : requis si étudiant
- `dateOfBirth` : optionnel, format YYYY-MM-DD

### **Validation Transaction**
- `amount` : requis, nombre positif
- `category` : requis, une des catégories prédéfinies
- `description` : requis, min 3 caractères
- `date` : requis, format YYYY-MM-DD
- `paymentMethod` : optionnel

### **Sécurité**
- **JWT Token** : Expire après 24h
- **Password Hashing** : Utiliser bcrypt
- **Rate Limiting** : 5 tentatives par minute
- **CORS** : Configuré pour le frontend
- **Input Validation** : Protection contre XSS/SQL Injection

---

## 🚀 **Exemple d'Implementation Node.js/Express**

### **Structure du projet**
```
backend/
├── src/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validation.js
│   ├── models/
│   │   ├── User.js
│   │   └── Transaction.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── transactions.js
│   │   └── admin.js
│   └── utils/
│       ├── database.js
│       └── jwt.js
├── .env
├── package.json
└── server.js
```

### **Variables d'environnement (.env)**
```
NODE_ENV=development
PORT=3000
JWT_SECRET=votre-secret-key-tres-longue-et-complexe
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre-mot-de-passe
DB_NAME=unispend
```

### **Installation et Démarrage**
```bash
# Installer les dépendances
npm install express mongoose bcryptjs jsonwebtoken cors dotenv

# Démarrer le serveur
npm start

# Ou en développement avec nodemon
npm run dev
```

---

## 📱 **Configuration Frontend**

### **URL de base de l'API**
```
const API_BASE_URL = 'http://localhost:3000/api';
```

### **Headers par défaut**
```javascript
const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
};
```

---

## 🔍 **Tests Postman**

Vous pouvez importer cette collection Postman pour tester tous les endpoints :

```json
{
  "info": {
    "name": "UniSpend API",
    "description": "API complète pour l'application UniSpend"
  },
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:3000/api"
    },
    {
      "key": "token",
      "value": ""
    }
  ]
}
```

---

**🎯 L'application frontend est maintenant prête à se connecter à votre backend !**
