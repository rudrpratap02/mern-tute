const redBtn = document.getElementById("red")

redBtn.addEventListener('click', ()=>{
  redBtn.style.backgroundColor='red';
})
const blueBtn = document.getElementById("blue")

blueBtn.addEventListener('click', ()=>{
  blueBtn.style.backgroundColor='blue';
})
const greenBtn = document.getElementById("green")

greenBtn.addEventListener('click', ()=>{
  greenBtn.style.backgroundColor='green';
})
const yellowBtn = document.getElementById("yellow")

yellowBtn.addEventListener('click', ()=>{
  yellowBtn.style.backgroundColor='yellow';
})


const nameIp = document.getElementById("input-name")
const greeting = document.querySelector(".name")
const inputBtn = document.getElementById("greet")

inputBtn.addEventListener("click", ()=>{

  const value =nameIp.value;

  greeting.textContent = "hello, "+value;

})