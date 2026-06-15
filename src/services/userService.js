const { users, saveDb } = require("../config/data");
const User = require("../models/User");

const createUser = (name, email) => {
    const user = new User(users.length + 1, name, email);

    users.push(user);
    saveDb();

    return user;
};

const getUsers = () => users;

const getUserById = (id) => {
    return users.find(user => user.id === Number(id));
};

module.exports = {
    createUser,
    getUsers,
    getUserById
};