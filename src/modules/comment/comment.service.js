const { Comment, User, Post } = require("../../DB");
const { Op } = require("sequelize");

// Bulk Create
const bulkCreate = (data) => Comment.bulkCreate(data);

// Update Comment
const updateComment = async (id, userId, content) => {
  const foundComment = await Comment.findByPk(id);

  if (!foundComment) {
    throw new Error("Comment not found");
  }

  if (foundComment.userId !== userId) {
    throw new Error("Unauthorized");
  }

  return await foundComment.update({ content });
};

// Find Or Create
const findOrCreateComment = async (data) =>
  Comment.findOrCreate({
    where: data,
  });

// Search
const searchComments = (word) =>
  Comment.findAndCountAll({
    where: {
      content: {
        [Op.like]: `%${word}%`,
      },
    },
  });

// Newest 3 Comments
const newestComments = (postId) =>
  Comment.findAll({
    where: { postId },
    order: [["createdAt", "DESC"]],
    limit: 3,
  });

// Details
const commentsDetails = (id) =>
  Comment.findByPk(id, {
    include: [
      {
        model: User,
      },
      {
        model: Post,
      },
    ],
  });

module.exports = {
  bulkCreate,
  updateComment,
  findOrCreateComment,
  searchComments,
  newestComments,
  commentsDetails,
};
