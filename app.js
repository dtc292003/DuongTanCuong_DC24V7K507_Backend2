const express = require("express");
const cors = require("cors");

const ApiError = require("./app/api-error");

// Routes
const contactsRouter = require("./app/routes/contact.route");
const authRouter = require("./app/routes/auth.route");

const app = express();

app.use(cors());
app.use(express.json());

// Contact API
app.use("/api/contacts", contactsRouter);

// Login API
app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
    res.json({ message: "Welcome to contact book application." });
});

// Handle 404 response
app.use((req, res, next) => {
    return next(new ApiError(404, "Resource not found"));
});

// Error-handling middleware
app.use((error, req, res, next) => {
    return res.status(error.statusCode || 500).json({
        message: error.message || "Internal Server Error",
    });
});

module.exports = app;