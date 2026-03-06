const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const dbConnect = require('./dbConnect');
const moviesRoute = require('./routes/movies');

const app = express();
app.use(cors());
app.use(express.json());

dbConnect();
const port = process.env.PORT || 5000;
app.use(moviesRoute);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

