const http = require("http");
const fs = require("fs");
const url = require("url");
const qs = require("querystring");
require("dotenv").config();
let server = http.createServer((req, res) => {
  let obj = url.parse(req.url, true);
  let method = req.method;
  let path = obj.pathname;
  console.log(method);
  let routes = {
    GET: {
      "/": function () {
        res.end("<h1>get method and / route</h1>");
      },
      "/login": function () {
        res.end("<h1>get method and login route</h1>");
      },
    },
    POST: {
      "/contact": function () {
        res.end("<h1>post method and contact route</h1>");
      },
      "/api": function () {
        res.end("<h1>post method and api route</h1>");
      },
    },
    NA: () => {
      res.end("<h2>no page found</h2>");
    },
  };
  if (routes[`${method}`][`${path}`]) {
    routes[`${method}`][`${path}`]();
  } else {
    routes["NA"]();
  }
});
server.listen(process.env.PORT, () =>
  console.log(`server is running at port ${process.env.PORT}`),
);
