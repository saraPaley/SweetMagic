const Product = require("../models/Product");
const { getAllBasketsByP_id } = require("./basketController");

const createNewProduct = async (req, res) => {

    const { name, code, company, price, inStock, type, picture } = req.body
    
    if (!name || !code || !company || !price || !picture) {
        // Confirm data
        return res.status(400).json({ message: 'fileds name, code, company, price, picture is required' })
    }
    // Create and store the new product
    const product = await Product.create({ name, code, company, price, inStock, type, picture })
    if (product) { // Created
        return res.status(201).json({ message:  ` New product created. (${product.name})`})
    } else {
        return res.status(400).json({ message: 'Invalid product' })
    }
}

const getAllProducts = async (req, res) => {
    // Get all Products from MongoDB
    const products = await Product.find().lean()
    // If no products
    if (!products?.length) {
        return res.status(400).json({ message: 'No products found' })
    }
    res.json(products)
}

const getProductById = async (req, res) => {
    const { id } = req.params
    // Get single product from MongoDB
    const product = await Product.findById(id).lean()
    // If no products
    if (!product) {
        return res.status(400).json({ message: 'No product found' })
    }
    res.json(product)
}

const updateProduct = async (req, res) => {
    const { _id, name, code, company, price, inStock, type, picture } = req.body
    // Confirm data
    if (!_id || !name || !code || !company || !price || !picture) {
        return res.status(400).json({ message: 'fields are required' })
    }
    // Confirm product exists to update
    const product = await Product.findById(_id).exec()
    if (!product) {
        return res.status(400).json({ message: 'Product not found' })
    }
    product.name = name,
    product.code = code;
    product.company = company;
    product.price = price;
    product.inStock = inStock;
    product.type = type;
    product.picture = picture;
    const updateProduct = await product.save()
    res.json(`'${updateProduct.name}' updated`)
}

const deleteProduct = async (req, res) => {
    const data = req.params
    // Confirm Product exists to delete
    const product = await Product.findById(data.id).exec()
    if (!product) {
        return res.status(400).json({ message: 'product not found' })
    }
    const obj = { name: product.name, id: product._id }
    //מחיקת המוצר מהסלים שהוא קיים בהם
    const res1 = await getAllBasketsByP_id(data.id)
    //מחיקה
    const result = await product.deleteOne()
    const reply = `Product '${obj.name}' deleted`
    res.json(reply)
}



module.exports = {
    createNewProduct, getAllProducts, updateProduct, deleteProduct, getProductById
}
