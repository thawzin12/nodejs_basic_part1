const event = require("events");
let myemitter = new event.EventEmitter();
myemitter.on("dowork", function () {
  console.log("I will eat");
});
setTimeout(() => setInterval(() => myemitter.emit("dowork"), 1000), 5000);
