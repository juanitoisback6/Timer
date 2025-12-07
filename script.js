const timer = document.getElementById("timer");
const startbtn = document.getElementById("Start");


let minutes = 0;
let seconds = 60;

let firstTime = 5;
let currentTime = 60;

function start() {
 

 if (currentTime === 0){

          clearInterval(myInterval);

 }else{

           currentTime -= 1;
          timer.textContent= currentTime;

 
 }

         

}


startbtn.addEventListener("click", ()=>{
let myInterval = setInterval(start, 1000

);

})
   

 