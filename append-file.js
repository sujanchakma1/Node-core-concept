const fs = require('fs');


// fs.writeFileSync('./output/app.log', "Application Started \n")
// console.log("File created");

const date = new Date().toISOString()

// fs.appendFileSync('./output/app.log', `${date}, User login \n`)
// console.log("user login");


fs.appendFileSync("./output/app.log", `Data Fetch \n`)
console.log("Data Fetch");