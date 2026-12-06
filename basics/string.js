const name = "manjesh"
const repoCount = 50

// console.log(name + repoCount)

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);


const gameName = new String('Manjesh')

console.log(gameName[0]);
console.log(gameName.__proto__);

console.log(gameName.length)
console.log(gameName.toUpperCase());

console.log(gameName.at(2)); 
console.log(gameName.indexOf('t'));

const newString = gameName.slice.apply(0, 4)
console.log(newString);

const anotherString = gameName.slice(-8, 4)
console.log(anotherString)

const newStringOne = "    manjesh    "
console.log(newStringOne)
console.log(newStringOne.trim());

const url = "https://manjesh.com/manjesh%20jaiswal"

console.log(url.replace('%20','-'))

console.log(url.includes('sundar'))

console.log(gameName.split('-'))