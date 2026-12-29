require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const PORT = process.env.PORT;
const authRoutes = require("./routes/authRoutes");
const cookieParser = require("cookie-parser");
const authMiddleware = require("./middleware/authMiddleware");
const habitRoutes = require("./routes/habitsRoutes");
const postRoutes = require("./routes/postRoutes");
const cors = require("cors");
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/habits", habitRoutes);
app.use("/api/posts", postRoutes);
/*get resuests*/
app.get("/", (req, res) => {
  res.send("Welcome to glowmate");
});
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You are authenticated!",
    user: req.user,
  });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
