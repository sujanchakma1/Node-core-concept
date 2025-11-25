const crypto = require('crypto');

const md5Hash = crypto.createHash("md5").update("sujan123").digest('hex')

console.log("md5  hash :", md5Hash);


const sha256Hash = crypto.createHash('sha256').update('sujan123').digest('hex')
const sha512Hash = crypto.createHash('sha512').update('sujan123').digest('hex')

console.log("shaHash : ", sha256Hash);
console.log("sha512Hash : ", sha512Hash);