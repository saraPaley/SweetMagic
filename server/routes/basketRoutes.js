const express = require("express")
const router = express.Router()

const basketController = require("../controllers/basketController")
const veryfyJWT= require("../middleware/verifyJWT")

router.use(veryfyJWT)
router.post("/", basketController.createNewBasket)
router.get("/",basketController.getAllBaskets)
router.delete("/:id",basketController.deleteBasket)

module.exports = router




