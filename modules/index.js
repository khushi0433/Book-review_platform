const sequelize = require('../config/db');
const User = require('./user');
const Book = require('./book');
const Review = require('./review');

const models = {
    User,
    Book,
    Review
};

Object.values(models).forEach(model => {
    if (model.associate) {
        model.associate(models);
    }
});

module.exports = {
    sequelize,
    ...models
};
