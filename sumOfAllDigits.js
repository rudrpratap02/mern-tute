export function sumOfDigits(n){
    let sum = 0;
    while(n>0){
        sum = n%10 +sum;
        n=Math.floor(n/10);
    }
    console.log(`sum of all digits = ${sum}`);
    return sum;
}