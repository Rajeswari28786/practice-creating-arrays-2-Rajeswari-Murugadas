let stringArray = Array(7).fill("Hello");
console.log(stringArray);

let updatedArray= stringArray.fill("Hi",1,5);
console.log(updatedArray);

let numbersArray = Array(5);
for(let i=0;i<numbersArray.length;i++)
    numbersArray[i] = i * 10;
console.log(numbersArray);