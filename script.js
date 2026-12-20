import { compoundInterest as cpmInt } from "./utility.js";


const result = cpmInt(10000,10,4,5)
const t = 5;

console.log(`the compound interest after ${t} years is ${result}`  );
