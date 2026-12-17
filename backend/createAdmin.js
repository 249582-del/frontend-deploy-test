const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/user");

require("dotenv").config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {

    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = await User.create({
      name: "Main Admin",
      email: "admin@foodie.com",
      password: hashedPassword,
      role: "admin"
    });

    console.log("Admin created successfully!");
    console.log(admin);

    process.exit();
  })
  .catch((error) => {
    console.error("Error:", error);
    process.exit(1);
  });