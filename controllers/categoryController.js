const Category = require("../models/Category");

const DEFAULT_CATEGORIES = ["work", "study", "personal"];

exports.getAll = async (req, res) => {
  
  for (const name of DEFAULT_CATEGORIES) {
    await Category.findOneAndUpdate(
      { name },
      { name },
      { upsert: true }
    );
  }

  const categories = await Category.find();
  res.json(categories);
};
