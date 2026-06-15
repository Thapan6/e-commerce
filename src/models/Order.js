class Order {
    constructor(id, userId, products, totalAmount) {
        this.id = id;
        this.userId = userId;
        this.products = products;
        this.totalAmount = totalAmount;
    }
}

module.exports = Order;