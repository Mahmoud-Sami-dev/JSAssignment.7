const service = require("./post.service");

// Create new Post
const createPost = async (req, res) => {
  try {
    const post = await service.createPost(req.body);
    return res.status(201).json({
      message: "Post created successfully",
      data: post,
    });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

//Delete Post by ID (only owner can delete)
const deletePost = async (req, res) => {
  try {
    await service.deletePost(req.params.postId, req.body.userId);
    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

//Retrieve all posts with user details & comments
const getDetails = async (req, res) => {
  try {
    const posts = await service.getDetails();
    return res.status(200).json({
      message: "Posts retrieved successfully",
      data: posts,
    });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

//Retrieve all posts with comments count
const getCommentCount = async (req, res) => {
  try {
    const posts = await service.getCommentCount();
    return res.status(200).json({
      message: "Posts with comment count retrieved successfully",
      data: posts,
    });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

module.exports = { createPost, deletePost, getDetails, getCommentCount };
