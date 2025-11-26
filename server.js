const express = require('express');
require('dotenv').config();
const cors = require('cors');
const app = express();
const authRoutes = require('./routes/auth');
const ouvrageRoutes = require('./routes/ouvrages');
const panierRoutes = require('./routes/panier');
const commandeRoutes = require('./routes/commandes');
const avisRoutes = require('./routes/avis');
const commentaireRoutes = require('./routes/commentaires');

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/ouvrages', ouvrageRoutes);
app.use('/api/panier', panierRoutes);
app.use('/api/commandes', commandeRoutes);
app.use('/api/avis', avisRoutes);
app.use('/api/commentaires', commentaireRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log('Server running on port', PORT));