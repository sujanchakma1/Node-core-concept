const fs = require("fs");

const content = "Node js is very powerful \n for backend";

fs.writeFile("./data/output/write-async.txt", content, (error) => {
  if (error) {
    console.error(error.message);
  }
});

console.log("Write text Asynchronously");
