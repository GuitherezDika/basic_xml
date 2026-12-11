const http = require('http');
const fs = require('fs');
const path = require('path');

const types = {
    ".html": "text/html; charset=utf-8",
    ".xml": "application/xml; charset=utf-8"
};

http.createServer((req, res) => {
    let urlPath;
    try {
        urlPath = decodeURIComponent(req.url.split('?')[0]);

    } catch (error) {
        res.writeHead(400);
        return res.end("Bad request");
    }

    if (urlPath.includes("\0")) {
        res.writeHead(400);
        return res.end("Bad Request")
    }
    if (req.method === 'POST' && urlPath === '/kirim') {
        let body = "";
        req.on("data", chunk => {
            body += chunk;
            if (body.length > 1e6) req.destroy();
        })
        req.on("end", () => {
            try {
                const data = JSON.parse(body);
                console.log("Diterima: ", data);
                res.writeHead(200, { "Content-Type": "application/json" })
                res.end(JSON.stringify({ pesan: "Halo " + data.nama + ", data " + data.message + " diterima!" }))

            } catch (e) {
                res.writeHead(400, { "Content-Type": "application/json" })
                res.end(JSON.stringify({ pesan: "JSON tidak valid!" }))
            }
        });
        return;
    }
    // http://localhost:3000/books.html
    const file = path.join(__dirname, urlPath === "/" ? "index1.html" : urlPath);
    if (!file.startsWith(__dirname + path.sep)) {
        res.writeHead(403);
        return res.end("Forbidden");
    }
    fs.readFile(file, (err, data) => {
        if (err) {
            res.writeHead(err.code === "ENOENT" || err.code === "EISDIR" ? 400 : 500);
            return res.end(err.code === 'ENOENT' || err.code === 'EISDIR' ? "Not Found" : "Server Error");
        }
        res.writeHead(200, { "Content-Type": types[path.extname(file)] || "text/plain" });
        res.end(data);
    });
}).listen(3000, () => console.log('http://localhost:3000'));
