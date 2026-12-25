export const oddCheck = function(items){
    let oddNo=0;
    for(let i = 0; i<items.length; i++ ){
        if(items[i]%2!=0){
            oddNo +=1;
        }
    }
    return oddNo;
}

