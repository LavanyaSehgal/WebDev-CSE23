const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === 'GET') {
        res.end("GET Request");
    }

    else if (req.method === 'POST') {
        res.end("POST Request");
    }

    else if (req.method === 'PUT') {
        res.end("PUT Request");
    }

    else if (req.method === 'DELETE') {
        res.end("DELETE Request");
    }

});

server.listen(3000, () => {
    console.log("Server started");
});