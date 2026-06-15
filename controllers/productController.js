const Product = require("../models/Product")

const createProduct = async (req, res) => {
    try {
        const {
            name, category, price, description, images, stock, unit
        } = req.body

        if (!name || !category || !price) {
            return res.status(400).json({
                success: false,
                message: "Name, category and price required"
            })
        }

        const product = await Product.create({
            name, category, price, description, images, stock, unit
        })

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error creating product",
            error: error.message
        });
    }
}

const getAllProducts = async (req, res) => {
    try {
        const products = await Product.aggregate([
            {
                $group: {
                    _id: "$category",
                    totalProducts: {
                        $sum: 1
                    },
                    products: {
                        $push: {
                            _id: "$_id",
                            name: "$name",
                            price: "$price",
                            stock: "$stock",
                            images: "$images"
                        }
                    }
                }
            },
            {
                $sort: {
                    _id: 1
                }
            }
        ])

        res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            data: products
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error in fetching products",
            error: error.message
        })
    }
}

module.exports = { createProduct, getAllProducts }