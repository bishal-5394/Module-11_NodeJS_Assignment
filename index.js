// const math = require("./math");

// console.log("Addition:", math.add(20, 10));
// console.log("Subtraction:", math.subtract(20, 10));

// Update


const http = require("http");
const math = require("./math");

console.log("Addition:", math.add(50, 10));
console.log("Subtraction:", math.subtract(35, 10));

const server = http.createServer((req, res) => {

    if (req.url === "/") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("Welcome to My Node.js Server");

    }

    else if (req.url === "/about") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("This is the About Page");

    }

    else {

        res.writeHead(404, {
            "Content-Type": "text/plain"
        });

        res.end("404 Page Not Found");

    }

});

server.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});