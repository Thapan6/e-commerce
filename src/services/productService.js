const { products, saveDb } = require("../config/data");
const Product = require("../models/Product");

const createProduct = (name, price, stock) => {
    const product = new Product(
        products.length + 1,
        name,
        price,
        stock
    );

    products.push(product);
    saveDb();

    return product;
};

const getProducts = () => products;

const getProductById = (id) => {
    return products.find(product => product.id === Number(id));
};

module.exports = {
    createProduct,
    getProducts,
    getProductById
};