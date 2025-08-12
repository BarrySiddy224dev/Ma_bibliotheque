module.exports = (req, res, next) => {
    const { titre, auteur, resume } = req.body;

    if (!titre || !auteur || !resume) {
        return res.status(400).json({ message: 'Titre, auteur et résumé sont obligatoires.' });
    }
    next();
};
