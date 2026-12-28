const express = require('express');
const fs = require('fs');

const app = express();

app.get('/', (req, res) => {
    res.send(fs.readFileSync('home.html', 'utf8'));
});

app.get('/about', (req, res) => {
    res.send(fs.readFileSync('about.html', 'utf8'));
});

app.get('/contact', (req, res) => {
    res.send(fs.readFileSync('contact.html', 'utf8'));
});

app.listen(3000, () => {
    console.log("Server running");
});