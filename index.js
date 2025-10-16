// Mypage web app

var http = require("http");
const fs = require("fs");
const path = require("path"); 
const port = 8000;

http.createServer(function (req, res) {
    // Builds file path based on request URL
    let filePath = path.join(__dirname, "public", req.url === "/" ? "myPage.html" : req.url);
    // Extracts file extension e.g. .html, .js, .css
    let extname = path.extname(filePath);
    let contentType = "text/html";

    // Sets value of contentType based on file extension
    switch (extname) {
        case ".css":
            contentType = "text/css";
            break;
        case ".js":
            contentType = "text/javascript";
            break;
        case ".png":
            contentType = "image/png";
            break;
        case ".jpg":
        case ".jpeg":
            contentType = "image/jpeg";
            break;
    }

    fs.readFile(filePath, "utf8", (err, content) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("404 Not Found");
        } else {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(content);
        }
    });
    }).listen(port, function() {
        console.log(`Node server is running on port ${port}...`);
});