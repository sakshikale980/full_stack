const router = require("express").Router();
const c = require("../controllers/order.controller");
const auth = require("../middlewares/auth.middleware");

router.get("/", auth, c.getAll);
router.get("/:id", auth, c.getById);
router.post("/", auth, c.create);
router.put("/:id", auth, c.update);
router.delete("/:id", auth, c.delete);

module.exports = router;
