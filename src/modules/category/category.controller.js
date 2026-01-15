const categoryService = require('./category.service');
const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/apiResponse');

exports.createCategory = asyncHandler(async (req, res) => {
    const category = await categoryService.createCategory(req.body);
    
    res.status(201).json(
        new ApiResponse(201, category, "Kateqoriya uğurla yaradıldı")
    );
});

exports.getCategories = asyncHandler(async (req, res) => {
    const categories = await categoryService.getAllCategories();
    
    res.status(200).json(
        new ApiResponse(200, categories, "Bütün kateqoriyalar gətirildi")
    );
});