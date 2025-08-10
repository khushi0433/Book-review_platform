const { Review, Book } = require('../modules');
const { Op } = require('sequelize');

exports.addReview = async (req, res) => {
    try {
        const { bookId, rating, comment } = req.body;
        const userId = req.user.id;

        const book = await Book.findByPk(bookId);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        const existingReview = await Review.findOne({
            where: { bookId, userId }
        });
        if (existingReview) {
            return res.status(400).json({ message: 'You have already reviewed this book' });
        }

        const newReview = await Review.create({
            bookId,
            userId,
            rating,
            comment,
        });

        res.status(201).json({ message: 'Review added successfully', review: newReview });
    } catch (error) {
        console.error('Add review error:', error);
        res.status(500).json({ message: 'Server error while adding review' });
    }
};

exports.updateReview = async (req, res) => {
    try {
        const reviewId = req.params.id;
        const { rating, comment } = req.body;
        const userId = req.user.id;

        const review = await Review.findByPk(reviewId);
        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        if (review.userId !== userId) {
            return res.status(403).json({ message: 'You can only update your own reviews' });
        }

        await review.update({ rating, comment });

        res.json({ message: 'Review updated successfully', review });
    } catch (error) {
        console.error('Update review error:', error);
        res.status(500).json({ message: 'Server error while updating review' });
    }
};

exports.deleteReview = async (req, res) => {
    try {
        const reviewId = req.params.id;
        const userId = req.user.id;

        const review = await Review.findByPk(reviewId);
        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        if (review.userId !== userId) {
            return res.status(403).json({ message: 'You can only delete your own reviews' });
        }

        await review.destroy();

        res.json({ message: 'Review deleted successfully' });
    } catch (error) {
        console.error('Delete review error:', error);
        res.status(500).json({ message: 'Server error while deleting review' });
    }
};

exports.getReviews = async (req, res) => {
    try {
        const { page = 1, limit = 10, bookId } = req.query;
        const offset = (page - 1) * limit;

        const whereClause = {};
        if (bookId) whereClause.bookId = bookId;

        const reviews = await Review.findAndCountAll({
            where: whereClause,
            limit: parseInt(limit),
            offset: parseInt(offset),
            include: [{
                model: require('../modules').User,
                attributes: ['id', 'name', 'email']
            }],
            order: [['createdAt', 'DESC']]
        });

        res.json({
            totalItems: reviews.count,
            totalPages: Math.ceil(reviews.count / limit),
            currentPage: parseInt(page),
            data: reviews.rows
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getBookReviews = async (req, res) => {
    try {
        const bookId = req.params.id;
        const { page = 1, limit = 10 } = req.query;
        const offset = (page - 1) * limit;

        const book = await Book.findByPk(bookId);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        const reviews = await Review.findAndCountAll({
            where: { bookId },
            limit: parseInt(limit),
            offset: parseInt(offset),
            include: [{
                model: require('../modules').User,
                attributes: ['id', 'name', 'email']
            }],
            order: [['createdAt', 'DESC']]
        });

        res.json({
            totalItems: reviews.count,
            totalPages: Math.ceil(reviews.count / limit),
            currentPage: parseInt(page),
            data: reviews.rows
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAverageRating = async (req, res) => {
    try {
        const bookId = req.params.id;

        const book = await Book.findByPk(bookId);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        const result = await Review.findOne({
            where: { bookId },
            attributes: [
                [require('sequelize').fn('AVG', require('sequelize').col('rating')), 'averageRating'],
                [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'totalReviews']
            ]
        });

        const averageRating = parseFloat(result.dataValues.averageRating) || 0;
        const totalReviews = parseInt(result.dataValues.totalReviews) || 0;

        res.json({
            bookId,
            averageRating: Math.round(averageRating * 10) / 10,
            totalReviews
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

