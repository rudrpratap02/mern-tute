export function factorFinder(n){
    for(let i=1; i<=n ; i++){
        if(n%i==0){
            console.log(`factors = ${i}`);
        }
    }
}