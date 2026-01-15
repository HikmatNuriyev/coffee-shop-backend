const Category = require('./category.model');

// Yeni kateqoriya yaratmaq
exports.createCategory = async (categoryData) => {
    return await Category.create(categoryData);
};

// Bütün kateqoriyaları gətirmək
exports.getAllCategories = async () => {
    return await Category.find();
};