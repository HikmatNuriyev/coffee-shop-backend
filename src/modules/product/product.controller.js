const productService = require('./product.service');
const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/apiResponse');

// 1. Məhsul Yaratmaq
exports.createProduct = asyncHandler(async (req, res) => {
    const productData = req.body;
    
    if (req.file) {
        productData.image = req.file.path;
    }

    const product = await productService.createProduct(productData);
    res.status(201).json(new ApiResponse(201, product, "Məhsul və şəkil əlavə edildi"));
});

// 2. Bütün Məhsulları Gətirmək (BU HİSSƏNİ ƏLAVƏ ET)
exports.getAllProducts = asyncHandler(async (req, res) => {
    const products = await productService.getProducts(); // Service-dəki adla eyni olmalıdır
    res.status(200).json(new ApiResponse(200, products, "Məhsullar siyahısı gətirildi"));
});

exports.deleteProduct = asyncHandler(async (req, res) => {
    // 1. URL-dən ID-ni götür (req.params.id)
    const { id } = req.params;

    // 2. Service-i çağır və ID-ni ona göndər
    const product = await productService.deleteProduct(id);

    // 3. Əgər belə bir məhsul tapılmadısa, xəta qaytar (yoxlama üçün)
    if (!product) {
        return res.status(404).json({ success: false, message: "Məhsul tapılmadı" });
    }

    // 4. Uğurlu cavab qaytar (ApiResponse ilə)
    res.status(200).json(new ApiResponse(200, null, "Məhsul silindi"));
});