const express = require("express")
const router = express.Router()
const productController = require("../controllers/productController")
const veryfyJWT= require("../middleware/verifyJWT")

router.post("/", veryfyJWT,productController.createNewProduct)
router.get("/",productController.getAllProducts)
router.get("/:id",productController.getProductById)
router.put("/",veryfyJWT,productController.updateProduct)
router.delete("/:id",veryfyJWT,productController.deleteProduct)

module.exports = router

