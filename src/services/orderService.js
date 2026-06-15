const { orders, users, products, saveDb } = require("../config/data");
const Order = require("../models/Order");

const createOrder = (userId, productIds) => {

    const user = users.find(u => u.id === Number(userId));

    if (!user) {
        throw new Error("User not found");
    }

    const orderedProducts = [];

    let total = 0;

    for (const id of productIds) {

        const product = products.find(
            p => p.id === Number(id)
        );

        if (!product) {
            throw new Error(`Product ${id} not found`);
        }

        if (product.stock <= 0) {
            throw new Error(`Product ${id} is out of stock`);
        }

        orderedProducts.push(product);

        total += product.price;
        product.stock -= 1;
    }

    const order = new Order(
        orders.length + 1,
        Number(userId),
        orderedProducts,
        total
    );

    orders.push(order);
    saveDb();

    return order;
};

const getOrders = () => orders;

module.exports = {
    createOrder,
    getOrders
};