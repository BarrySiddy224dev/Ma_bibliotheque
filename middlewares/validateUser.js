// middlewares/validateUser.js

const Joi = require("joi"); // Joi permet de valider facilement les données

// Création d'un schéma de validation pour un utilisateur
const userSchema = Joi.object({
  nom: Joi.string()
    .min(3) // au moins 3 caractères
    .max(50) // max 50 caractères
    .required()
    .messages({
      "string.empty": "Le nom est obligatoire",
      "string.min": "Le nom doit contenir au moins 3 caractères",
      "string.max": "Le nom ne doit pas dépasser 50 caractères",
    }),

  email: Joi.string()
    .email({ tlds: { allow: false } }) // valide le format email
    .required()
    .messages({
      "string.empty": "L'email est obligatoire",
      "string.email": "Le format de l'email est invalide",
    }),

  motdepasse: Joi.string()
    .min(6) // minimum 6 caractères
    .required()
    .messages({
      "string.empty": "Le mot de passe est obligatoire",
      "string.min": "Le mot de passe doit contenir au moins 6 caractères",
    }),
});

// Middleware de validation
module.exports = (req, res, next) => {
  const { error } = userSchema.validate(req.body, { abortEarly: false });

  if (error) {
    // Retourner tous les messages d'erreurs trouvés
    return res.status(400).json({
      errors: error.details.map((err) => err.message),
    });
  }

  // Si tout est OK, on passe au middleware suivant ou au contrôleur
  next();
};
