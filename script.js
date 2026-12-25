import { firstNno } from "./firstNno.js";
import { tableOfN } from "./tableOfN.js";
import { primeChecker } from "./primeChecker.js";
import {factorFinder} from "./factors.js"
import { sumOfDigits } from "./sumOfAllDigits.js";
import { armstrongCheck } from "./armstrongCheck.js";

let n=153;

console.log(`Number :- ${n}`);


console.log(`sum of first n no. = `+firstNno(n));

console.log(tableOfN(n));

console.log(`is Prime = `+primeChecker(n));

console.log(factorFinder(n));
console.log(sumOfDigits(n));

console.log(`is an armstrong No. =`+ armstrongCheck(n));

