const mongoose = require('mongoose')
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    code: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    inStock: {
        type: Boolean,
        default: "true"
    },
    type: {
        type: String,
        enum: ['carry', 'bed', 'toy', 'dummy','bottle', 'hygiene','miscellaneous'],
        default: 'miscellaneous'
    },
    picture: {
        type: String,
        required: true
    }

}, {
    timestamps: true
})
module.exports = mongoose.model('Product', productSchema)