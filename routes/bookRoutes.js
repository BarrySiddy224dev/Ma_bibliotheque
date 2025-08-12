const express = require('express');
const router = express.Router();
const { createBook, getBooks, updateBook, deleteBook } = require('../controllers/bookController');
const upload = require('../middlewares/uploadImageMiddleware');
const auth = require('../middlewares/authMiddleware');
const validateBook = require('../middlewares/validateBook');

router.post('/', auth, upload.single('image'), validateBook, createBook);
router.get('/', getBooks);
router.put('/:id', auth, upload.single('image'), updateBook);
router.delete('/:id', auth, deleteBook);

module.exports = router;
