const express = require("express");

const {
    createOrder,
    getOrders
} = require("../handlers/orderHandler");

const router = express.Router();

router.post("/", createOrder);

router.get("/", getOrders);

module.exports = router;