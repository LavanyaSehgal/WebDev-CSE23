
const http = require('http');

const server = http.createServer((req, res) => {

    // GET /
    if (req.method === 'GET' && req.url === '/') {

        res.writeHead(200, {
            'Content-Type': 'text/plain',
            'Cache-Control': 'no-cache'
        });

        res.end("Welcome to Node.js Server!");
    }

    // GET /about
    else if (req.method === 'GET' && req.url === '/about') {

        res.writeHead(200, {
            'Content-Type': 'text/html',
            'Cache-Control': 'no-cache',
            'X-Custom-Header': 'MyNodeServer'
        });

        res.end(`
            <html>
            <head>
                <title>About Page</title>
            </head>
            <body>
                <h1>About Us</h1>
                <p>This is a Node.js HTTP Server.</p>
            </body>
            </html>
        `);
    }

    // GET /info
    else if (req.method === 'GET' && req.url === '/info') {

        res.writeHead(200, {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache'
        });

        const info = {
            server: "Node.js",
            method: req.method,
            url: req.url,
            port: 3000,
            message: "Server Information"
        };

        res.end(JSON.stringify(info, null, 2));
    }

    // 404 - Not Found
    else {

        res.writeHead(404, {
            'Content-Type': 'text/plain'
        });

        res.end("404 - Page Not Found");
    }

});

// Start server
server.listen(3000, () => {
    console.log("Server started at http://localhost:3000");
});
