const { model } = require("mongoose");

// Use ../ to go up one level from the 'model' folder
const { OrdersSchema } = require("../schemas/OrdersSchema"); 

const OrdersModel = new model("order", OrdersSchema);

module.exports = { OrdersModel };