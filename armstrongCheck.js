export function armstrongCheck(n){
    let original = n;
    const digits = n.toString().length;
    let sum = 0;

    while(n>0){
        let digit = n %10 ;
        sum = digit**digits + sum;
        n = Math.floor(n/10);
    }

    if(sum == original){
        return true;
    }else{
        return false;
    }
}