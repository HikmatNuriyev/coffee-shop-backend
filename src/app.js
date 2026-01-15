const express = require('express');
const cors = require('cors');
const path = require('path');

// Route importları
const categoryRoutes = require('./modules/category/category.route');
const productRoutes = require('./modules/product/product.route');

const app = express();

// 1. Middlewares (Giriş qatları)
app.use(cors()); // Digər saytlardan (məsələn: React) müraciət üçün
app.use(express.json()); // JSON dataları oxumaq üçün
app.use(express.urlencoded({ extended: true })); // Form-data (Multer) üçün dəstək

// 2. Static Files (Şəkillərin linklə açıla bilməsi üçün)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// 3. API Routes (Sifarişləri qəbul edən ofisiantlar)
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);

// 4. Test Route
app.get('/', (req, res) => {
    res.send('Coffee Shop API is running successfully! ☕');
});

// 5. GLOBAL ERROR HANDLER (Təhlükəsizlik toru)
// Bu hissə hər hansı bir xəta baş verdikdə serverin çökməsinin qarşısını alır
app.use((err, req, res, next) => {
    console.error("❌ Xəta baş verdi:", err.message);

    // MongoDB-də eyni ad (duplicate key) xətası üçün xüsusi mesaj
    if (err.code === 11000) {
        return res.status(400).json({
            success: false,
            message: "Bu adda məlumat artıq mövcuddur. Zəhmət olmasa fərqli bir ad istifadə edin."
        });
    }

    // Digər bütün gözlənilməz xətalar üçün
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Serverdə daxili xəta baş verdi"
    });
});

module.exports = app;