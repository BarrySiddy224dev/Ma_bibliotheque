const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Générer un token JWT
const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// Inscription
exports.register = async (req, res) => {
    try {
        const { nom, email, motdepasse } = req.body;

        // Vérifier si l'utilisateur existe déjà
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: 'Cet email est déjà utilisé' });

        // Créer l'utilisateur
        user = new User({
            nom,
            email,
            motdepasse,
            avatar: req.file ? `/uploads/avatars/${req.file.filename}` : null
        });

        await user.save();

        res.status(201).json({
            message: 'Utilisateur créé avec succès',
            user,
            token: generateToken(user._id)
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Connexion
exports.login = async (req, res) => {
    try {
        const { email, motdepasse } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Identifiants invalides' });

        const isMatch = await user.comparePassword(motdepasse);
        if (!isMatch) return res.status(400).json({ message: 'Identifiants invalides' });

        res.json({
            message: 'Connexion réussie',
            user,
            token: generateToken(user._id)
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
