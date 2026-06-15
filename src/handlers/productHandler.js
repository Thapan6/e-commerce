const productService = require("../services/productService");

const createProduct = (req, res) => {

    const { name, price, stock } = req.body;

    if (!name || price === undefined || stock === undefined) {
        return res.status(400).json({
            message: "Name, price, and stock are required"
        });
    }

    if (price < 0 || stock < 0) {
        return res.status(400).json({
            message: "Price and stock must be non-negative"
        });
    }

    const product = productService.createProduct(
        name,
        price,
        stock
    );

    res.status(201).json(product);
};

const getProducts = (req, res) => {
    res.json(productService.getProducts());
};

module.exports = {
    createProduct,
    getProducts
};