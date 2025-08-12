const Book = require('../models/Book');

// Ajouter un livre
exports.createBook = async (req, res) => {
    try {
        const { titre, auteur, resume } = req.body;
        const imagePath = req.file ? `/uploads/books/${req.file.filename}` : null;

        const book = new Book({
            titre,
            auteur,
            resume,
            image: imagePath,
            createdBy: req.user._id
        });

        await book.save();
        res.status(201).json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Récupérer les livres avec pagination et tri
exports.getBooks = async (req, res) => {
    try {
        const { page = 1, limit = 5, sortBy = 'createdAt', order = 'desc' } = req.query;

        const books = await Book.find()
            .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
            .skip((page - 1) * limit)
            .limit(parseInt(limit));

        const total = await Book.countDocuments();

        res.json({
            total,
            page: parseInt(page),
            totalPages: Math.ceil(total / limit),
            books
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Modifier un livre
exports.updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        if (req.file) {
            updateData.image = `/uploads/books/${req.file.filename}`;
        }

        const book = await Book.findByIdAndUpdate(id, updateData, { new: true });

        if (!book) return res.status(404).json({ message: 'Livre introuvable.' });

        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Supprimer un livre
exports.deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findByIdAndDelete(id);
        if (!book) return res.status(404).json({ message: 'Livre introuvable.' });
        res.json({ message: 'Livre supprimé.' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
