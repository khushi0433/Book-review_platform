const { sequelize } = require('../config/db');
const { DataTypes } = require('sequelize');

const Book = sequelize.define('Book', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    author: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    genre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
    },
    isbn: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
    },
    averageRating: {
        type: DataTypes.FLOAT,
        defaultValue: 0,
    }
}, {
    timestamps: true
});

Book.associate = (models) => {
    Book.hasMany(models.Review, { foreignKey: 'bookId', as: 'reviews' });
};

module.exports = Book;
