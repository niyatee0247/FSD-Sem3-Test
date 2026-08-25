import http from "http";

const PORT = 3000;

function sendHtml(res, statusCode, title, content) {
  res.writeHead(statusCode, {
    "Content-Type": "text/html; charset=utf-8"
  });

  res.end(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${title}</title>
    </head>
    <body>
      <nav>
        <a href="/">Home</a> |
        <a href="/home">Home Page</a> |
        <a href="/about">About</a>
      </nav>
      <hr>
      ${content}
    </body>
    </html>
  `);
}

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    sendHtml(
      res,
      200,
      "My College",
      "<h1>Welcome to My College</h1><p>This is the college website.</p>"
    );
  } else if (req.url === "/home") {
    sendHtml(
      res,
      200,
      "Home Page",
      "<h1>Home Page</h1><p>Welcome to the home page of My College.</p>"
    );
  } else if (req.url === "/about") {
    sendHtml(
      res,
      200,
      "About",
      "<h1>About Computer Science Department</h1><p>We teach programming and modern technology.</p>"
    );
  } else {
    sendHtml(
      res,
      404,
      "404 Page Not Found",
      "<h1>404 - Page Not Found</h1><p>The requested page does not exist.</p>"
    );
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});