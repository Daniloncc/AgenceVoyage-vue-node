import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Base de donnes


let forfaits = [
  {
    id: 1,
    nom: "Séjour à Paris",
    description: "Découvrez la ville lumière, ses monuments emblématiques et sa gastronomie raffinée",
    prix: 1299.99,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop",
    categorie: "Culture"
  },
  {
    id: 2,
    nom: "Plages de Bali",
    description: "Détendez-vous sur les plages paradisiaques de Bali avec des eaux cristallines",
    prix: 1899.99,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop",
    categorie: "Plage"
  },
  {
    id: 3,
    nom: "Trek au Machu Picchu",
    description: "Aventure inoubliable au cœur des montagnes péruviennes et des ruines incas",
    prix: 2199.99,
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&h=600&fit=crop",
    categorie: "Aventure"
  },
  {
    id: 4,
    nom: "Safari au Kenya",
    description: "Observez les animaux sauvages dans leur habitat naturel lors d'un safari authentique",
    prix: 2899.99,
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop",
    categorie: "Aventure"
  },
  {
    id: 5,
    nom: "Rome Antique",
    description: "Explorez les trésors historiques de Rome : Colisée, Vatican et fontaine de Trevi",
    prix: 1499.99,
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&h=600&fit=crop",
    categorie: "Culture"
  },
  {
    id: 6,
    nom: "Maldives Paradisiaque",
    description: "Séjour de rêve dans un bungalow sur pilotis avec vue sur l'océan Indien",
    prix: 3499.99,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&h=600&fit=crop",
    categorie: "Plage"
  },
  {
    id: 7,
    nom: "Tokyo Moderne",
    description: "Immergez-vous dans la culture japonaise entre tradition et modernité",
    prix: 2299.99,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop",
    categorie: "Culture"
  },
  {
    id: 8,
    nom: "Cancún Tout Inclus",
    description: "Forfait tout inclus sur les plus belles plages du Mexique avec animations",
    prix: 1799.99,
    image: "https://images.unsplash.com/photo-1568402102990-bc541580b59f?w=800&h=600&fit=crop",
    categorie: "Plage"
  }
];
// Compteur pour les autres IDs
let nextId = 9;

// GET - Obtenir tous les forfaits
app.get('/api/forfaits', (req, res) => {
  res.json(forfaits);
});

// GET - Obtenir un forfait par ID
app.get('/api/forfaits/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const forfait = forfaits.find(f => f.id === id);

  if (forfait) {
    res.json(forfait);
  } else {
    res.status(404).json({ message: 'Forfait non trouvé' });
  }
});

// POST - Creer forfait
app.post('/api/forfaits', (req, res) => {
  const nouveauForfait = {
    id: nextId++,
    nom: req.body.nom,
    description: req.body.description,
    prix: parseFloat(req.body.prix),
    image: req.body.image,
    categorie: req.body.categorie
  };

  forfaits.push(nouveauForfait);
  res.status(201).json(nouveauForfait);
});

// PUT - Mettre a jour 
app.put('/api/forfaits/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = forfaits.findIndex(f => f.id === id);

  if (index !== -1) {
    forfaits[index] = {
      id: id,
      nom: req.body.nom,
      description: req.body.description,
      prix: parseFloat(req.body.prix),
      image: req.body.image,
      categorie: req.body.categorie
    };
    res.json(forfaits[index]);
  } else {
    res.status(404).json({ message: 'Forfait non trouvé' });
  }
});

// DELETE - Supprimer forfait
app.delete('/api/forfaits/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = forfaits.findIndex(f => f.id === id);

  if (index !== -1) {
    const forfaitSupprime = forfaits.splice(index, 1)[0];
    res.json({ message: 'Forfait supprimé avec succès', forfait: forfaitSupprime });
  } else {
    res.status(404).json({ message: 'Forfait non trouvé' });
  }
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(` Serveur API demaree sur http://localhost:${PORT}`);
  console.log(` Routes disponibles:`);
  console.log(` GET    /api/forfaits      - Liste tous les forfaits`);
  console.log(` GET    /api/forfaits/:id  - Obtenir un forfait`);
  console.log(` POST   /api/forfaits      - Créer un forfait`);
  console.log(` PUT    /api/forfaits/:id  - Modifier un forfait`);
  console.log(` DELETE /api/forfaits/:id  - Supprimer un forfait`);
});
