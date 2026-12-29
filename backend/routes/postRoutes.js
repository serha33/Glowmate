const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const Post = require("../models/post.js");
const router = express.Router();
const mongoose = require("mongoose");
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { content } = req.body;

    if (typeof content !== "string" || content.trim().length === 0) {
      return res.status(400).json({
        message: "Post content is required",
      });
    }

    if (content.trim().length > 1000) {
      return res.status(400).json({
        message: "Post cannot exceed 1000 characters",
      });
    }

    const newPost = await Post.create({
      user: req.user.userId,
      content: content.trim(),
    });

    res.status(201).json({
      message: "Post created successfully",
      post: newPost,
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
    const posts = await Post.find({})
      .sort({ createdAt: -1 })
      .populate("user", "username profilePic role")
      .populate("comments.user", "username profilePic role");
    res.status(200).json({
      message:
        posts.length === 0 ? "No posts yet" : "Posts fetched successfully",
      posts: posts,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server error",
    });
  }
});
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Validate post ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid post ID",
      });
    }

    // 2. Find the post
    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    // 3. Check ownership
    if (post.user.toString() !== req.user.userId) {
      return res.status(403).json({
        message: "You cannot delete someone else's post",
      });
    }

    // 4. Delete post
    await post.deleteOne();

    return res.status(200).json({
      message: "Post deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server error",
    });
  }
});
router.put("/:id/like", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Validate ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid post ID",
      });
    }

    // Find post
    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    // Check whether user already liked the post
    const alreadyLiked = post.likes.some(
      (likeId) => likeId.toString() === userId,
    );

    if (alreadyLiked) {
      await Post.findByIdAndUpdate(id, {
        $pull: { likes: userId },
      });
    } else {
      await Post.findByIdAndUpdate(id, {
        $addToSet: { likes: userId },
      });
    }

    // Fetch updated post
    const updatedPost = await Post.findById(id);

    return res.status(200).json({
      message: alreadyLiked ? "Post unliked" : "Post liked",
      post: updatedPost,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server error",
    });
  }
});
router.post("/:id/comments", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    // Validate post ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid post ID",
      });
    }

    // Validate comment content
    if (typeof content !== "string" || content.trim().length === 0) {
      return res.status(400).json({
        message: "Comment cannot be empty",
      });
    }

    if (content.trim().length > 500) {
      return res.status(400).json({
        message: "Comment cannot exceed 500 characters",
      });
    }

    // Find post
    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    // Add comment
    post.comments.push({
      user: req.user.userId,
      content: content.trim(),
    });

    await post.save();

    return res.status(201).json({
      message: "Comment added successfully",
      post,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server error",
    });
  }
});
router.get("/:id/comments", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    // Validate post ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid post ID",
      });
    }

    // Find post and populate comment authors
    const post = await Post.findById(id).populate(
      "comments.user",
      "username profilePic role",
    );

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    return res.status(200).json({
      message: "Comments fetched successfully",
      comments: post.comments,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server error",
    });
  }
});

module.exports = router;
