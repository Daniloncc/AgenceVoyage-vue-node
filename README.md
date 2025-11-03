# 🌍 Agence de Voyage - Application Vue.js + Express

Application complète de gestion de forfaits de voyage avec:
- ✅ Frontend Vue.js avec Vue Router
- ✅ Backend Express.js avec API REST
- ✅ CRUD complet (Créer, Lire, Modifier, Supprimer)
- ✅ Navigation fonctionnelle (Accueil, Forfaits, À propos)
- ✅ Toutes les opérations sans rechargement de page

## 📋 Fonctionnalités

### Gestion des Forfaits
1. **Ajouter un nouveau forfait** - Formulaire modal avec validation
2. **Afficher la liste des forfaits** - Grille responsive avec images
3. **Modifier un forfait existant** - Édition en modal
4. **Supprimer un forfait** - Avec confirmation
5. **Filtrer par catégorie** - Culture, Plage, Aventure

### Navigation
- 🏠 **Accueil** - Page d'accueil avec présentation
- 📋 **Forfaits** - Gestion complète des forfaits
- ℹ️ **À propos** - Informations sur l'agence

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (v18 ou supérieur)
- npm ou yarn

### Backend (API Express)

```bash
# Aller dans le dossier backend
cd backend

# Installer les dépendances
npm install

# Démarrer le serveur (port 3000)
npm start
```

Le serveur API sera disponible sur: `http://localhost:3000`

### Frontend (Vue.js)

```bash
# Dans un nouveau terminal, aller dans le dossier frontend
cd frontend

# Installer les dépendances
npm install

# Démarrer le serveur de développement (port 5173)
npm run dev
```

L'application sera disponible sur: `http://localhost:5173`

## 🔧 API Endpoints

### Forfaits
- `GET /api/forfaits` - Obtenir tous les forfaits
- `GET /api/forfaits/:id` - Obtenir un forfait spécifique
- `POST /api/forfaits` - Créer un nouveau forfait
- `PUT /api/forfaits/:id` - Modifier un forfait
- `DELETE /api/forfaits/:id` - Supprimer un forfait

### Exemple de requête POST
```json
{
  "nom": "Séjour à Paris",
  "description": "Découvrez la ville lumière...",
  "prix": 1299.99,
  "image": "https://example.com/image.jpg",
  "categorie": "Culture"
}
```

## 📁 Structure du Projet

```
agence-voyage-nouveau/
├── backend/
│   ├── server.js          # Serveur Express avec API REST
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── views/
    │   │   ├── AccueilView.vue      # Page d'accueil
    │   │   ├── ForfaitsView.vue     # Gestion des forfaits (CRUD)
    │   │   └── AProposView.vue      # Page À propos
    │   ├── router/
    │   │   └── index.js             # Configuration des routes
    │   ├── services/
    │   │   └── api.js               # Service API (axios)
    │   ├── App.vue                  # Composant principal
    │   ├── main.js                  # Point d'entrée
    │   └── style.css                # Styles Tailwind
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 🎨 Technologies Utilisées

### Frontend
- **Vue.js 3** - Framework JavaScript
- **Vue Router** - Navigation
- **Axios** - Requêtes HTTP
- **Tailwind CSS** - Styles
- **Vite** - Build tool

### Backend
- **Express.js** - Framework Node.js
- **CORS** - Gestion des requêtes cross-origin
- **Node.js** - Runtime JavaScript

## ✨ Fonctionnalités Techniques

- 🔄 **Opérations asynchrones** - Toutes les requêtes HTTP sont asynchrones
- 💾 **Base de données en mémoire** - Les données sont stockées dans le serveur
- 🎯 **API RESTful** - Architecture REST complète
- 📱 **Responsive** - Interface adaptative mobile/desktop
- 🎨 **UI/UX moderne** - Design avec Tailwind CSS
- ✅ **Validation** - Formulaires avec validation
- 🔔 **Notifications** - Feedback visuel des actions

## 🐛 Corrections Apportées

1. ✅ **Navigation fonctionnelle** - Le lien "À propos" fonctionne correctement
2. ✅ **Suppression du panier** - Interface simplifiée sans panier
3. ✅ **CRUD complet** - Toutes les opérations fonctionnent via l'API
4. ✅ **Pas de rechargement** - Toutes les actions sont en AJAX

## 📝 Notes

- Les données sont stockées en mémoire côté serveur
- Au redémarrage du serveur, les données reviennent à l'état initial
- Pour une version production, connectez une vraie base de données (MongoDB, PostgreSQL, etc.)

## 🎯 Prochaines Améliorations Possibles

- Ajouter une base de données persistante
- Authentification utilisateur
- Upload d'images
- Pagination des forfaits
- Recherche textuelle
- Favoris et réservations

---

Bon développement ! 🚀
# AgenceVoyage-vue-node
