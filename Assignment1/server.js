const express = require('express');
const app = express();

app.use(express.json());

// Product data
let products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000, quantity: 5 },
    { id: 2, name: "Mobile", category: "Electronics", price: 20000, quantity: 10 },
    { id: 3, name: "Book", category: "Education", price: 500, quantity: 20 }
];

// GET - Display all products
app.get('/products', (req, res) => {
    res.json(products);
});

// GET - Display product by ID
app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).json({ message: "Product ID not found" });
    }

    res.json(product);
});

// POST - Add new product
app.post('/products', (req, res) => {
    const { name, category, price, quantity } = req.body;

    if (!name || !category || price == null || quantity == null) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const newProduct = {
        id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name,
        category,
        price,
        quantity
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    });
});

// PUT - Update product
app.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    const { name, category, price, quantity } = req.body;

    if (name !== undefined) product.name = name;
    if (category !== undefined) product.category = category;
    if (price !== undefined) product.price = price;
    if (quantity !== undefined) product.quantity = quantity;

    res.json({
        message: "Product updated successfully",
        product
    });
});

// DELETE - Delete product
app.delete('/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    products.splice(index, 1);

    res.json({ message: "Product deleted successfully" });
});

// GET - Filter by category
app.get('/products/category/:category', (req, res) => {
    const result = products.filter(
        p => p.category.toLowerCase() === req.params.category.toLowerCase()
    );

    if (result.length === 0) {
        return res.status(404).json({ message: "Category not found" });
    }

    res.json(result);
});

// Start server
app.listen(3000, () => {
    console.log("Product API running at http://localhost:3000");
});
