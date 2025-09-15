const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const usersFile = "./users.json";

// Signup route
app.post("/api/signup", (req, res) => {
    const { username, email, password } = req.body;

    let users = [];
    if (fs.existsSync(usersFile)) {
        users = JSON.parse(fs.readFileSync(usersFile));
    }

    if (users.find((u) => u.email === email)) {
        return res.status(400).json({ error: "Email already registered" });
    }

    users.push({ username, email, password });
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));

    res.json({ message: "Account created successfully" });
});

// Login route
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    if (!fs.existsSync(usersFile)) {
        return res.status(400).json({ error: "No users found" });
    }

    const users = JSON.parse(fs.readFileSync(usersFile));
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
    }

    res.json({ message: "Login successful", token: "dummy-jwt-token" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
