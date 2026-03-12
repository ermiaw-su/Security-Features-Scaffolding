const rateLimit = require("express-rate-limit");

module.exports = rateLimit({
    windowMs: 60 * 100, //1 minute
    max: 5,
    message: "Too many requests from this IP, please try again after 1 minute"
})