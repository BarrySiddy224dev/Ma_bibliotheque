require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const bookRoutes = require('./routes/bookRoutes');

const app = express();

// Middleware global
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 🔹 Servir les fichiers uploadés en statique
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);

// Connexion MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ Connecté à MongoDB Atlas');
        app.listen(process.env.PORT || 5000, () => console.log(`🚀 Serveur démarré sur le port ${process.env.PORT || 5000}`));
    })
    .catch(err => console.error(err));
