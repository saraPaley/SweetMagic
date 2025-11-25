const Basket = require("../models/Basket");

const createNewBasket = async (req, res) => {
    const { product } = req.body
    const user = req.user
    if (!product) { // Confirm data
        return res.status(400).json({ message: 'filed product is required' })
    }
    // Create and store the new product to the basket
    const basket = await Basket.create({ user, product })
    if (basket) { // Created
        return res.status(201).json({ message: 'you add product to your basket' })
    } else {
        return res.status(400).json({ message: 'Invalid basket ' })
    }
}
//הנוכחי user  להביא את כל הסלים ל 
const getAllBaskets = async (req, res) => {
    const id = req.user._id
    const allBaskets = await Basket.find({ user: id }).populate("user").populate("product")
    // If no baskets
    if (!allBaskets?.length) {
        return res.status(400).json({ message: 'No baskets found' })
    }
    res.json(allBaskets)
}

//פונקציית פנימית למחיקת מוצר מסלים
const getAllBasketsByP_id = async (id) => {
    const allBaskets = await Basket.find({ product: id }).populate("product").populate("user")
    // If no baskets
    if (!allBaskets?.length) {
        return
    }
    allBaskets.forEach(async (e) => {
        const result = await e.deleteOne()
    })
}

// const getBasketById = async (req, res) => {
//     const { id } = req.params
//     // Get single basket from MongoDB
//     const basket = await Basket.findById(id).lean()
//     // If no basket
//     if (!basket) {
//         return res.status(400).json({ message: 'No basket found' })
//     }
//     res.json(basket)
// }


const deleteBasket = async (req, res) => {
    const data = req.params
    // Confirm Product exists to delete
    const basket = await Basket.findById(data.id).exec()
    if (!basket) {
        return res.status(400).json({ message: 'basket not found' })
    }
    const result = await basket.deleteOne()
    res.json(`you delete product from your basket`)
}



module.exports = {
    createNewBasket, getAllBaskets,  deleteBasket,
    getAllBasketsByP_id

}
