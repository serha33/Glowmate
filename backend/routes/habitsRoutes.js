const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const Habit = require("../models/habit.js");
const router = express.Router();

router.post("/create", authMiddleware, async (req, res) => {
  try {
    const newHabit = await Habit.create({
      user: req.user.userId,
      title: req.body.title,
      type: req.body.type,
      scheduledDays: req.body.scheduledDays,
    });
    res.status(201).json({
      message: "Habit created successfully",
      habit: newHabit,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});
router.get("/", authMiddleware, async (req, res) => {
  try {
    const habits = await Habit.find({
      user: req.user.userId,
    });
    res.status(200).json({
      message: "Habit found successfully",
      habits: habits,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const updatedHabit = await Habit.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.userId,
      },
      {
        title: req.body.title,
        type: req.body.type,
        scheduledDays: req.body.scheduledDays,
      },
      {
        new: true,
      },
    );
    if (!updatedHabit) {
      return res.status(404).json({
        message: "Habit not found or unauthorized",
      });
    }
    res.status(200).json({
      message: "Habit updated successfully",
      habits: updatedHabit,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const deleteHabit = await Habit.findOneAndDelete({
      _id: req.params.id,
      user: req.user.userId,
    });
    if (!deleteHabit) {
      return res.status(404).json({
        message: "Habit not found or unauthorized",
      });
    }
    res.status(200).json({
      message: "Habit deleted successfully",
      habits: deleteHabit,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});
router.get("/", authMiddleware, async (req, res) => {
  try {
    const habits = await Habit.find({
      user: req.user.userId,
    });

    res.status(200).json({ habits });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});
module.exports = router;
