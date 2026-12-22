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
router.patch("/:id/complete", authMiddleware, async (req, res) => {
  try {
    const today = new Date();
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user.userId,
    });
    if (!habit) {
      return res.status(404).json({
        message: "Habit not found or unauthorized",
      });
    }
    const todayString = today.toISOString().split("T")[0];
    const isComplete = habit.completedDates.some((date) => {
      return date.toISOString().split("T")[0] === todayString;
    });
    if (isComplete) {
      habit.completedDates = habit.completedDates.filter((date) => {
        return date.toISOString().split("T")[0] !== todayString;
      });
    } else {
      habit.completedDates.push(today);
    }
    await habit.save();
    res.status(200).json({
      message: "Habit completion updated successfully",
      habit,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});
module.exports = router;
