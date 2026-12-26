const divideNumbers = (num1,num2)=>{
  return new Promise((resolve,reject)=>{
if(num2 === 0){
  reject(new Error("division by 0 is not allowed"));
  return;
}
else resolve(num1/num2);
})

}


const testCases = [
  [10, 2],   
  [9, 4],    
  [-15, 3],  
  [0, 5],    
  [7, 0],    
  [20, -4]
]

const runTests = async()=>{
  for(const[a,b] of testCases){
    try{
      const result = await divideNumbers(a,b);
      console.log(`${a}/${b}=${result}`);
  
    }catch(err){
      console.log(`${a}/${b}=${err}`);
    }
  }
}

runTests();