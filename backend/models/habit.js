const mongoose = require("mongoose");

const habitSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
    scheduledDays: {
      type: [String],
      required: true,
    },
    completedDates: {
      type: [Date],
      required: true,
    },
  },
  { timestamps: true },
);
const Habit = mongoose.model("Habit", habitSchema);
module.exports = Habit;
