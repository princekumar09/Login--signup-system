const express = require("express");
const bcrypt = require("bcryptjs");
const path = require("path");
const collection = require("./config");
const app = express();
app.use(express.static("public"));

app.use(express.json());

// Middleware
app.use(express.urlencoded({ extended: false }));

// Set the view engine to EJS
app.set("view engine", "ejs");

// Routes

app.get("/", (req, res) => {
  res.render("Login");
});

app.get("/signup", (req, res) => {
  res.render("signup");
});


     // register user

app.post("/signup", async (req, res) => {
  const data = {
    name: req.body.username,
    password: req.body.password,
  };



  // check if the user already exists in the database
const existingUser = await collection.findOne({ name: data.name });
if (existingUser) {
    res.send("User already exists. Please choose a different username.");
} else {
    // hash the password using bcrypt
    const saltRounds = 10; // Number of salt rounds for bcrypt
    const hashedPassword = await bcrypt.hash(data.password, saltRounds);

    data.password = hashedPassword; // Replace the hash password with original password
}


  const userdata = await collection.insertMany(data);
  console.log(userdata);
});

    // Login user
app.post("/login", async (req, res) => {
    try {
        const check = await collection.findOne({ name: req.body.username });
        if (!check) {
            res.send("user name cannot found");
        }

        // compare the hash password from the database with the plain text
        const isPasswordMatch = await bcrypt.compare(req.body.password, check.password);
        if (isPasswordMatch) {
            res.render("home");
        } else {
            res.send("wrong password");
        }
    } catch {
        res.send("wrong Details");
    }
});


// Server listen
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
