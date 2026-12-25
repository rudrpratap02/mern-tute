export function maxARR(items){
    let maxNum = items[0];
    for(let i = 0 ; i < items.length ; i++){
        if(items[i]>maxNum){
            maxNum = items[i];
        }
    } 
    return maxNum; 
}