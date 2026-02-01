const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: ["work", "study", "personal"],
    unique: true
  }
});

module.exports = mongoose.model("Category", categorySchema);
