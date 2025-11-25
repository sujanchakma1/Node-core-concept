const arg = process.argv

const name = arg [2] || "guest"
const date = new Date().getHours()

let greetings

if(date > 12){
  greetings = "Good Morning"
}else if(date > 18){
  greetings = "Good Afternoon"
}else{
  greetings = "Good Evening"
}

console.log(`${greetings}, ${name}`);