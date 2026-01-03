const router = require("express").Router();
const c = require("../controllers/product.controller");
const auth = require("../middlewares/auth.middleware");

router.post("/", auth, c.create);       
router.get("/", auth, c.getAll);         
router.get("/:id", auth, c.getById);     
router.put("/:id", auth, c.update);       
router.delete("/:id", auth, c.delete);   

module.exports = router;
