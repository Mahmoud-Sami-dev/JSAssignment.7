const { DataTypes } = require("sequelize");
const { sequelize } = require("../connection.js");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
     
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        checkPasswordLength(value) {
          if (value.length < 6) {
            throw new Error("Password must be at least 6 characters long");
          }
        },
      },
    },

    role: {
      type: DataTypes.ENUM("admin", "user"),
      allowNull: false,
      defaultValue: "user",
    },
  },
  {
    hooks: {
      beforeCreate(user) {
        if (user.password.length < 2) {
          throw new Error("Password must be at least 2 characters long");
        }
      },
    },
  }
);

module.exports = User;