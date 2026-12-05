const http = require("http");
const { getHomePage } = require("/app");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(getHomePage());
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor ejecutandose en el puerto ${PORT}`);
});