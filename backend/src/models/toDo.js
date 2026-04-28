const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema(
  {
    content: { type: String, required: true },
    isCompleted: { type: Boolean, default: false },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Todo", TodoSchema);
