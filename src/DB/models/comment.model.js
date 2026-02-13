const { DataTypes } = require("sequelize");
const { sequelize } = require("../connection");

const Comment = sequelize.define("Comment", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },

  content: DataTypes.TEXT,

  postId: DataTypes.INTEGER,

  userId: DataTypes.INTEGER,
});

module.exports = Comment;
