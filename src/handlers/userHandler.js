const userService = require("../services/userService");

const createUser = (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    const user = userService.createUser(name, email);

    res.status(201).json(user);
};

const getUsers = (req, res) => {
    res.json(userService.getUsers());
};

module.exports = {
    createUser,
    getUsers
};