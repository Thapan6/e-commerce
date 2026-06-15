const orderService = require("../services/orderService");

const createOrder = (req, res) => {

    try {

        const { userId, productIds } = req.body;

        if (!userId || !productIds || !Array.isArray(productIds) || productIds.length === 0) {
            return res.status(400).json({
                message: "UserId and non-empty productIds array are required"
            });
        }

        const order = orderService.createOrder(
            userId,
            productIds
        );

        res.status(201).json(order);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });
    }
};

const getOrders = (req, res) => {
    res.json(orderService.getOrders());
};

module.exports = {
    createOrder,
    getOrders
};