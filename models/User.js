const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Définition du schéma utilisateur
const userSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: [true, 'Le nom est obligatoire'],
        minlength: [3, 'Le nom doit contenir au moins 3 caractères']
    },
    email: {
        type: String,
        required: [true, 'L’email est obligatoire'],
        unique: true,
        match: [/^\S+@\S+\.\S+$/, 'Veuillez entrer un email valide']
    },
    motdepasse: {
        type: String,
        required: [true, 'Le mot de passe est obligatoire'],
        minlength: [6, 'Le mot de passe doit contenir au moins 6 caractères']
    },
    avatar: {
        type: String,
        default: null // on stockera juste le chemin de l'image
    }
}, { timestamps: true });

// Middleware Mongoose → hash du mot de passe avant sauvegarde
userSchema.pre('save', async function (next) {
    if (!this.isModified('motdepasse')) return next();
    const salt = await bcrypt.genSalt(10);
    this.motdepasse = await bcrypt.hash(this.motdepasse, salt);
    next();
});

// Méthode pour comparer un mot de passe en clair avec le hash
userSchema.methods.comparePassword = async function (motdepasse) {
    return await bcrypt.compare(motdepasse, this.motdepasse);
};

module.exports = mongoose.model('User', userSchema);
