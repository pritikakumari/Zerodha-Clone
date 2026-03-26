//const { model } = require("mongoose");
//const { HoldingSchema} = require('../schemas/HoldingsSchema');
//const HoldingsModel = new model("holdings", HoldingsSchema);
//module.exports = { HoldingsModel };

const { Schema, model } = require("mongoose");

// 1. Define the Schema (The structure)
const HoldingsSchema = new Schema({
  name: String,
  qty: Number,
  avg: Number,
  price: Number,
  net: String,
  day: String,
  isLoss: Boolean,
});

// 2. Create the Model using that Schema
// REMOVE the "new" keyword here; mongoose.model() is a function call.
const HoldingsModel = model("holding", HoldingsSchema);

// 3. Export it
module.exports = { HoldingsModel };