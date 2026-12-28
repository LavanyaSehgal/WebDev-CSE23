
const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

let books = [
    { id: 1, title: "JavaScript Basics", author: "John", year: 2024 },
    { id: 2, title: "Python Programming", author: "David", year: 2023 },
    { id: 3, title: "Web Development", author: "Smith", year: 2025 }
];

// GET - Display all books
app.get('/books', (req, res) => {
    res.json(books);
});

// POST - Add a new book
app.post('/books', (req, res) => {
    const { title, author, year } = req.body;

    if (!title || !author || year == null) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const book = {
        id: books.length ? Math.max(...books.map(b => b.id)) + 1 : 1,
        title,
        author,
        year
    };

    books.push(book);
    res.status(201).json(book);
});

// PUT - Update book
app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id === Number(req.params.id));

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    const { title, author, year } = req.body;

    if (title !== undefined) book.title = title;
    if (author !== undefined) book.author = author;
    if (year !== undefined) book.year = year;

    res.json(book);
});

// DELETE - Delete book
app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Book not found" });
    }

    books.splice(index, 1);
    res.json({ message: "Book deleted successfully" });
});

app.listen(3000, () => {
    console.log("Library server running on port 3000");
});
