
const API = '/books';

// Display all books
async function loadBooks() {
    const response = await fetch(API);
    const books = await response.json();

    const list = document.getElementById('bookList');
    list.innerHTML = '';

    books.forEach(book => {
        list.innerHTML += `
            <tr>
                <td>${book.id}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.year}</td>
                <td>
                    <button onclick="editBook(${book.id})">Edit</button>
                    <button onclick="deleteBook(${book.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// Add or update book
async function saveBook() {
    const id = document.getElementById('bookId').value;

    const book = {
        title: document.getElementById('title').value,
        author: document.getElementById('author').value,
        year: Number(document.getElementById('year').value)
    };

    if (!book.title || !book.author || !book.year) {
        alert("Please fill all fields");
        return;
    }

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API}/${id}` : API;

    const response = await fetch(url, {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(book)
    });

    if (!response.ok) {
        alert("Operation failed");
        return;
    }

    alert(id ? "Book Updated!" : "Book Added!");

    document.getElementById('bookId').value = '';
    document.getElementById('title').value = '';
    document.getElementById('author').value = '';
    document.getElementById('year').value = '';

    loadBooks();
}

// Edit book
async function editBook(id) {
    const response = await fetch(API);
    const books = await response.json();

    const book = books.find(b => b.id === id);

    if (!book) return;

    document.getElementById('bookId').value = book.id;
    document.getElementById('title').value = book.title;
    document.getElementById('author').value = book.author;
    document.getElementById('year').value = book.year;
}

// Delete book
async function deleteBook(id) {
    if (!confirm("Are you sure you want to delete this book?")) {
        return;
    }

    const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
    });

    if (response.ok) {
        alert("Book Deleted!");
        loadBooks();
    }
}

// Load books when page opens
loadBooks();
