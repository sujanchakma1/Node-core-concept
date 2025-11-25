const fs = require('fs');


const writeSync = "Node js is awesome language \n for backend"

try{
fs.writeFileSync('./data/output/write-sync.txt', writeSync)
console.log("text add synchronously");
}catch(error){
  console.error(error.message);
}

