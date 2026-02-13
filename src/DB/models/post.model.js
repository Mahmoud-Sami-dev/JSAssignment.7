const { DataTypes } = require("sequelize");
const { sequelize } = require("../connection");

const Post = sequelize.define(
  "Post",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    title: DataTypes.STRING,

    content: DataTypes.TEXT,
  },
  {
    paranoid: true, //soft delete
  },
);

module.exports = Post;
