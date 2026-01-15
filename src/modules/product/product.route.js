const express = require('express');
const router = express.Router();
const productController = require('./product.controller');
// BAX BU SƏTİR ÇATIŞMIRDI:
const upload = require('../../middlewares/upload'); 

router.route('/')
    .post(upload.single('image'), productController.createProduct)
    .get(productController.getAllProducts);
    router.route('/:id')
    .delete(productController.deleteProduct);

module.exports = router;