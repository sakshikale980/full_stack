const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ADD src IN PATH
app.use("/api/products", require("./src/routes/product.routes"));
app.use("/api/auth", require("./src/routes/auth.routes"));
app.use("/api/orders", require("./src/routes/order.routes"));
app.use("/api/weather", require("./src/routes/weather.routes"));

const errorHandler = require("./src/middlewares/error.middleware");
app.use(errorHandler);

module.exports = app;
