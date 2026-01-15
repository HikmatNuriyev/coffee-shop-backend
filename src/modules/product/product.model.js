const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Məhsul adı mütləqdir"],
        unique: true,
        trim: true
    },
    description: { // 'desciption' yazmışdın, düzəltdim
        type: String,
        trim: true
    },
    price: {
        type: Number,
        required: [true, "Qiymət mütləqdir"],
        min: [0, "Qiymət mənfi ola bilməz"]
    },
    category: {
        type: mongoose.Schema.Types.ObjectId, // Bu, kateqoriyanın ID-sidir
        ref: 'Category', // 'Category' modelinə istinad edir
        required: [true, "Məhsulun kateqoriyası mütləqdir"]
    },
    image: {
        type: String, // Şəkilin serverdəki yolu
        default: 'no-photo.jpg'
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);