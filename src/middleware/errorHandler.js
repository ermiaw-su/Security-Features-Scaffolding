const logger = require("../middleware/logger");

module.exports = (err, req, res, next) => {
    logger.info(`Error: ${err.message}`);
    
    console.log(err);

    res.status(500).json({
        message: "Something went wrong"
    });
}