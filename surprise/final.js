const username = localStorage.getItem("username") || "Cutie";

document.getElementById("wish").innerHTML =
`Happy Birthday ${username}! 💜`;

confetti({
particleCount:300,
spread:180,
origin:{y:0.6}
});

setInterval(()=>{

confetti({

particleCount:40,

spread:120,

origin:{
x:Math.random(),
y:Math.random()-0.2
}

});

},2500);

function restart(){

window.location.href="index.html";

}