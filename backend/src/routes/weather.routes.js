const router = require("express").Router();
const c = require("../controllers/weather.controller");
const auth = require("../middlewares/auth.middleware");

router.get("/", auth, c.getWeather);

module.exports = router;
