const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
    }

    console.log('++ ', req.url);


    if (req.method === 'GET' && req.url === "/api/books") {
        fs.readFile(path.join(__dirname, "books.xml"), (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "application/xml" });
                return res.end("<error>Gagal membaca File!</error>")
            }
            res.writeHead(200, { "Content-Type": "application/xml; charset=utf-8" });
            console.log('+ get => ', data.toString());

            res.end(data);
        });
        return;
    }

    if (req.method === 'POST' && req.url === "/api/books") {
        let body = "";
        req.on("data", chunk => {
            body += chunk;
            if (body.length > 1e6) req.destroy();
        });
        req.on("end", () => {
            if (!body.trim().startsWith("<")) {
                res.writeHead(400, { "Content-Type": "application/xml" });
                return res.end("<error>Bukan XML</error>");
            }
            console.log("+ diterima: ", body);
            res.writeHead(201, { "Content-Type": "application/xml; charset=utf-8" });
            res.end("<ok>Buku diterima</ok>")
        });
        return;
    }

    res.writeHead(404, { "Content-Type": "application/xml; charset=utf-8" });
    res.end("<error>Not Found</error>");
});
server.listen(3001, () => console.log("http://localhost:3001"));
