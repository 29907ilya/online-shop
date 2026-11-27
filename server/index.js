const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const sequelize = require('./db');
require('./models/models');
const app = express();
const port = process.env.PORT || 5000;
const cors = require("cors");
const router = require("./routes/index");
const errorHandler = require("./middleware/errorHandling");
const fileUpload = require('express-fileupload');
const staticPath = path.resolve(__dirname, 'static');

app.use(cors());
app.use(express.json());
app.use(fileUpload({}));
app.use('/static', express.static(staticPath));
app.use('/api', router)

app.use(errorHandler)

const start = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync();

        app.listen(port, () => {
            console.log(`Server started on port  ${port}`);
        })

    } catch (error) {
        console.log(error);
    }
}

start();