const { error } = require('console');
const fs = require('fs');

console.log("Start reading");
fs.readFile('./data/diary.txt','utf-8', (error, data)=>{
  if(error){
    console.error(error)
  }
  console.log(data);
})

console.log("Finished");