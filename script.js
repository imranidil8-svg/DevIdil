// color animation

let hue=0
let locked=false

setInterval(()=>{

if(!locked){

hue++
document.body.style.background=`hsl(${hue},50%,95%)`

}

},120)

document.getElementById("lockColor").onclick=()=>{

locked=!locked

}



// dark mode

document.getElementById("darkBtn").onclick=()=>{

document.body.classList.add("dark")

}

document.getElementById("lightBtn").onclick=()=>{

document.body.classList.remove("dark")

}



// requests system

let requests=JSON.parse(localStorage.getItem("requests"))||[]

function showRequests(){

let list=document.getElementById("requestList")

list.innerHTML=""

requests.forEach(r=>{

list.innerHTML+=`<div class="requestCard"><b>${r.name}</b><p>${r.text}</p></div>`

})

}

showRequests()

function addRequest(){

let name=document.getElementById("reqName").value
let text=document.getElementById("reqText").value

requests.push({name,text})

localStorage.setItem("requests",JSON.stringify(requests))

showRequests()

}



// rating stars

const stars=document.querySelectorAll(".star")

stars.forEach((star,index)=>{

star.onclick=()=>{

stars.forEach(s=>s.classList.remove("active"))

for(let i=0;i<=index;i++){

stars[i].classList.add("active")

}

}

})



// likes

let likes=localStorage.getItem("likes")||0
let dislikes=localStorage.getItem("dislikes")||0

document.getElementById("likeCount").innerText=likes
document.getElementById("dislikeCount").innerText=dislikes

function like(){

likes++
localStorage.setItem("likes",likes)

document.getElementById("likeCount").innerText=likes

}

function dislike(){

dislikes++
localStorage.setItem("dislikes",dislikes)

document.getElementById("dislikeCount").innerText=dislikes

}