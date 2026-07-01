const http = require("http");
require("dotenv").config();
const fs = require("fs");
let server = http.createServer((req, res) => {
  let readStream = fs.createReadStream("asy.txt");

  readStream.pipe(res);
});
server.listen(process.env.PORT, () =>
  console.log(`server is running at port ${process.env.port}`),
);
