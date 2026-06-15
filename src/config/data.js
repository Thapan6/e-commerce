const { readDb, writeDb } = require("./storage");

const db = readDb();

const users = db.users;
const products = db.products;
const orders = db.orders;

const saveDb = () => writeDb({ users, products, orders });

module.exports = {
    users,
    products,
    orders,
    saveDb
};