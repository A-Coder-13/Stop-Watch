let display = document.getElementById("display");
let start = document.getElementById("start");
let stop = document.getElementById("stop");
let timelaps = document.getElementById("timelap");
let reset = document.getElementById("reset");
let timelaps_list = document.getElementById("timelaps-list");
let timelapsarray = JSON.parse(localStorage.getItem("time")) || [];

let timer = 0;
let startOrStop = null;
timelaps.setAttribute("disabled","true")


start.addEventListener("click", () => {
  if (startOrStop !== null) {
    return;
  }
  startOrStop = setInterval(() => {
    timer = timer + 0.01;
    display.textContent = timer.toFixed(2);
  }, 10);
});

stop.addEventListener("click", () => {
  clearInterval(startOrStop);
  startOrStop = null;
});

reset.addEventListener("click", () => {
  timer = 0;
  clearInterval(startOrStop);
  startOrStop = null;
  display.textContent = "00:00";
  localStorage.clear();
  timelaps_list.innerHTML = "";
});

let time = "";
timelaps.addEventListener("click", () => {
  time = display.textContent;
  timelapsarray.push({ time });
  localStorage.setItem("time", JSON.stringify(timelapsarray));
  showlaps();
});

let showlaps = () => {
  timelaps_list.innerHTML = "";
  timelapsarray.map((lap) => {
    return (timelaps_list.innerHTML += `
                    <li>${lap.time}</li>   
                    `);
  });
};

document.addEventListener("click", (e)=>{
  if(e.target.tagName == "BUTTON"){
    if(startOrStop == null){
      start.removeAttribute("disabled")
      timelaps.setAttribute("disabled","true")
    }else{
      start.setAttribute("disabled","true")
      timelaps.removeAttribute("disabled")
    }
  }
})
showlaps();
