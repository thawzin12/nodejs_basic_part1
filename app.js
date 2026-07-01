const http = require("http");
let server = http.createServer((req, res) => {
  res.end(
    `<h1>Hello How are you? I am Thaw Zin Htet you are the great developer</h1>`,
  );
});
server.listen(3000, () => console.log("server is running at port 3000"));
