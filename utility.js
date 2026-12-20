

export function compoundInterest(p,r,n,t){
    let a =  p*(1+(r/100)/n)**(n*t);
    return a-p;
}