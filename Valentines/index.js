// Falling hearts
for(let i=0;i<30;i++){
  const heart=document.createElement("div");
  heart.className="heart";
  heart.innerHTML="♥";
  heart.style.left=Math.random()*100+"vw";
  heart.style.animationDuration=(3+Math.random()*5)+"s";
  document.body.appendChild(heart);
}

// Countdown
const valentine=new Date("Feb 14, 2026").getTime();
setInterval(()=>{
  const now=new Date().getTime();
  const diff=valentine-now;
  const days=Math.floor(diff/(1000*60*60*24));
  document.getElementById("countdown").innerText =
    days + " days until Valentine’s 💕";
},1000);

// Name input ENTER
document.getElementById("nameInput").addEventListener("keydown",e=>{
  if(e.key==="Enter"){
    if(e.target.value.trim().toLowerCase()==="sahriekah"){
      goPage(2);
    }else{
      alert("Only my Valentine can enter 💔");
    }
  }
});

// Page navigation
function goPage(n){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  const page=document.getElementById("page"+n);
  if(page) page.classList.add("active");
}

function yesPage(){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.getElementById("yesPage").classList.add("active");
}

function noPage(){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.getElementById("noPage").classList.add("active");
}

// Envelope open/close
function toggleEnvelope(){
  document.querySelector(".envelope").classList.toggle("open");
}

// Music on scroll
let musicPlayed = false;

window.addEventListener("scroll",()=>{
     const music = document.getElementById("bgMusic");
     if (!musicPlayed) {
    music.play();
    musicPlayed = true;
     }
  document.getElementById("bgMusic").play();
  document.getElementById("bgMusic").volume = 0.5;
});
