const { error } = require('console');
const fs = require('fs');

fs.writeFileSync('./output/temp.txt',"Temporary File created")
console.log("file created");
if(fs.existsSync('./output/temp.txt')){
  console.log("temp File Exits");
  fs.unlinkSync('./output/temp.txt')
  console.log("Temp File Deleted");
}

try{
  fs.unlinkSync("./output/temp.txt")
}catch(error){
  console.error(error.message);
}

fs.writeFile('./output/temp2.txt', "Temporary 2 file created", error=>{
  if(error){
    console.error(error.message);
  }
  console.log("Another Temp File Created");
  fs.unlink('./output/temp2.txt', error=>{
    if(error){
      console.error(error.message);
    }else{
      console.log("Another Temp File Deleted");
    }
  })
})

