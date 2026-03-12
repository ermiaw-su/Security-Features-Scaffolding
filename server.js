require("dotenv").config();
const app = require("./src/app");
const getDB = require("./src/config/db");

getDB();

const port = 3000;

app.listen(port, ()=> {
    console.log(`Server is running on port ${port}`);
})