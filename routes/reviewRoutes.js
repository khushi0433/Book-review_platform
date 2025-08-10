const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const auth = require('../middlewares/authMiddlewares');

router.post('/reviews', auth, reviewController.addReview);
router.put('/reviews/:id', auth, reviewController.updateReview);
router.delete('/reviews/:id', auth, reviewController.deleteReview);
router.get('/reviews', reviewController.getReviews);
router.get('/books/:id/reviews', reviewController.getBookReviews);
router.get('/books/:id/average-rating', reviewController.getAverageRating);

module.exports = router;
