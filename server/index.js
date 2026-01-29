const express = require('express');
const User = require('./models/user');

const cors = require('cors');
const dbConnection = require('./config/db');
const cookieParser = require('cookie-parser');
require("dotenv").config();

const app = express();


app.use(cookieParser());
app.use(cors());
app.use(express.json());

console.log("server");
const userRouter = require('./routes/user.routes');
app.use("/api", userRouter); 



app.listen(5000, () => {
    console.log('Server is running on port 5000');
});




