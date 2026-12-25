import { maxARR } from "./maxArray.js";
import { sum } from "./sum.js";
import {oddCheck} from "./countOdd.js"

const items = [1,2,3,7,13,4];

console.log(items);

console.log(`max no. = ` + maxARR(items));
console.log(`sum of all no. = ` + sum(items));
console.log(`no. of odd no. = ` + oddCheck(items));

