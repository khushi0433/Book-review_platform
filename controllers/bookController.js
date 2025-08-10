const { Book } = require('../modules');

exports.getBooks = async (req, res) => {
    try {
        const { page = 1, limit = 10, genre, author, title } = req.query;

        const offset = (page - 1) * limit;

        const whereClause = {};
        if (genre) whereClause.genre = genre;
        if (author) whereClause.author = author;
        if (title) whereClause.title = { [require('sequelize').Op.like]: `%${title}%` };

        const books = await Book.findAndCountAll({
            where: whereClause,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'DESC']]
        });

        res.json({
            totalItems: books.count,
            totalPages: Math.ceil(books.count / limit),
            currentPage: parseInt(page),
            data: books.rows
        });
    } catch (error) {
        console.error('Get books error:', error);
        res.status(500).json({ message: 'Server error while fetching books' });
    }
};

exports.getBookById = async (req, res) => {
    try {
        const bookId = req.params.id;

        const book = await Book.findByPk(bookId);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.json(book);
    } catch (error) {
        console.error('Get book error:', error);
        res.status(500).json({ message: 'Server error while fetching book' });
    }
};

exports.addBook = async (req, res) => {
    try {
        const { title, author, genre, description, ISBN } = req.body;

        const newBook = await Book.create({
            title,
            author,
            genre,
            description,
            ISBN
        });

        res.status(201).json({ message: 'Book added successfully', book: newBook });
    } catch (error) {
        console.error('Add book error:', error);
        res.status(500).json({ message: 'Server error while adding book' });
    }
};

exports.updateBook = async (req, res) => {
    try {
        const bookId = req.params.id;
        const { title, author, genre, description, ISBN } = req.body;

        const book = await Book.findByPk(bookId);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        await book.update({ title, author, genre, description, ISBN });

        res.json({ message: 'Book updated successfully', book });
    } catch (error) {
        console.error('Update book error:', error);
        res.status(500).json({ message: 'Server error while updating book' });
    }
};

exports.deleteBook = async (req, res) => {
    try {
        const bookId = req.params.id;

        const book = await Book.findByPk(bookId);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        await book.destroy();

        res.json({ message: 'Book deleted successfully' });
    } catch (error) {
        console.error('Delete book error:', error);
        res.status(500).json({ message: 'Server error while deleting book' });
    }
};
