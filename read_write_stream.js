const fs = require("fs");
let readStream = fs.createReadStream("hello.txt");
let writeStream = fs.createWriteStream("new.txt");
readStream.on("data", function () {
  readStream.pipe(writeStream);
});
