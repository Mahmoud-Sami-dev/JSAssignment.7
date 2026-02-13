const express = require("express");
const { connectDB, sequelize } = require("./DB");

const userRoutes = require("./modules/user");
const postRoutes = require("./modules/post");
const commentRoutes = require("./modules/comment");
const app = express();
const port = 3000;

// Sync all defined models to the DB (force :true && alter:true) to drop and recreate tables
sequelize.sync({});


app.use(express.json()); // Middleware to parse JSON request bodies [row json]
app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/comments", commentRoutes);

connectDB();

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

//https://nassefm807-7801898.postman.co/workspace/Mahmoud-Sami-Nassef's-Workspace~2c8f71e3-56cd-43ad-874e-f48b10c4129c/collection/51125510-55ffffe4-754b-4904-af3e-149112556966?action=share&creator=51125510&active-environment=51125510-a6a01ba8-8aeb-4d6b-ac3f-555686cd98a7