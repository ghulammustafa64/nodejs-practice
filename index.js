const personName = "Ali";
console.log(personName);

 const fileSystem  = require("fs");
const fileContent = fileSystem.readFileSync("./text.txt", "utf-8");
console.log(fileContent);

 console.log("Next line");

  fileSystem.readFile("./text.txt", "utf-8", (error, fileData) => {
  console.log(fileData);
});

console.log("Next line");


  fileSystem.writeFileSync("file.txt", "File created using Node runtime");
fileSystem.writeFileSync("./text.txt", "this content was also written using Node.js");
 fileSystem.appendFileSync("./text.txt", " additional text added using append method.");

const serverModule = require("http");

const appServer = serverModule.createServer((request, response) => {
  const routePath = request.url;

 if (routePath === "/") {
    response.end("Welcome to Home Page");
  } else if (routePath === "/about") {
    response.end("<h1 style='color:blue;'>About Section Loaded</h1>");
  } 
  else if (routePath === "/contact") {
    response.end("<h1 style='color:red;'>Contact Page Opened.</h1>");
  } 
  else {
    response.writeHead(404, {
    "content-type": "text/html",
      "custom-header": "node-server"
    });
    response.end("Page not found");
  }
});

appServer.listen(5000, "127.0.0.1", () => {
  console.log("Server is activated now");
});