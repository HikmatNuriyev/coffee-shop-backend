const Product = require('./product.model');

exports.createProduct = async (productData) => {
    return await Product.create(productData);
};

exports.getProducts = async () => {
    // .populate('category') - Bu Senior fəndidir! 
    // Kateqoriyanın sadəcə ID-sini yox, bütün məlumatlarını gətirir.
    return await Product.find().populate('category');
};
exports.deleteProduct = async (id) => {
    return await Product.findByIdAndDelete(id);
};