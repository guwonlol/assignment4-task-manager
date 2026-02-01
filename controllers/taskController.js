const Task = require("../models/WorkItem");

exports.getAll = async (req, res) => {
  const tasks = await Task.find().populate("category");
  res.json(tasks);
};

exports.create = async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json(task);
};

exports.update = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(task);
};

exports.remove = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
