const http = require("http");
const { join } = require("path");

const server = http.createServer((req, res) => {
    if(req.method == "GET") {
        res.end("Status Code 200 OK. Response from server");
    }
});

server.listen(3000);