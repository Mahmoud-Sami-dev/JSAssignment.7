
const { Post, User, Comment, sequelize } = require("../../DB");
// Create new Post
const createPost = async (data) => {
  if (!data.title || !data.content || !data.userId) {
    throw new Error("Title, content, and userId are required");
  }
  const post = new Post(data); //new instance of Post model
  return await post.save(); //save to database
};

//Delete Post by ID (only owner can delete)
const deletePost = async (postId, userId) => {
  // Find the post by ID
  const post = await Post.findByPk(postId); // Include soft-deleted posts
  // If post not found, throw an error
  if (!post) {
    throw new Error("Post not found");
  }
  // Check if the user is the owner of the post by comparing the userId of the post with the userId provided in the request
  // If the user is the owner, delete the post
  if (post.userId !== Number(userId)) throw new Error("Not authorized");
  return await post.destroy();
};

//Retrieve all posts with user details & comments
const getDetails = async () => {
  return await Post.findAll({
    attributes: ["id", "title", "content"],
    include: [
      {
        model: User,
        attributes: ["id", "name", "email"],
      },
      {
        model: Comment,
        include: [
          {
            model: User,
            attributes: ["id", "name", "email"],
          },
        ],
      },
    ],
  });
};

//Retrieve all posts with comments count
const getCommentCount = async () => {
  return await Post.findAll({
    attributes: [
      "id",
      "title",
      "content",
      [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentCount"],
    ],
    include: [
      {
        model: Comment,
        attributes: [], // Exclude comment details, we only want the count
      },
    ],
    group: ["Post.id"], // Group by post ID to get correct counts
  });
};

module.exports = { createPost, deletePost, getDetails, getCommentCount };