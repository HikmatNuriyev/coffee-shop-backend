const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // Şəkillər bura gedəcək
    },
    filename: function (req, file, cb) {
        // Faylın adını unikal edirik: tarix + orijinal ad
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

module.exports = upload;