const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("assignment7", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

function connectDB() {
  sequelize
    .authenticate()
    .then(() => {
      console.log("Connection has been established successfully.");
    })
    .catch((err) => {
      console.error("Unable to connect to the database:", err);
    });
}
module.exports = { connectDB, sequelize };
