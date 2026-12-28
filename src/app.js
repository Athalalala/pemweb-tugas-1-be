const express = require('express');
const cors = require('./middleware/cors');
const requestLogger = require('./middleware/request-logger');
const productsRouter = require('./routes/products.routes');

const app = express();

app.use(cors);
app.use(express.json());
app.use(requestLogger);
app.use('/products', productsRouter);

module.exports = app;
