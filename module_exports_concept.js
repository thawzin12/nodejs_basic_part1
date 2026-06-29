// other file
function doWork() {
  console.log("I am start working now");
}
const swim = function () {
  console.log("I am working from homw.");
};
module.exports.swim = swim;
module.exports.doWork = doWork;
// main app file
const helper = require("./helper");
helper.swim();
helper.doWork();
