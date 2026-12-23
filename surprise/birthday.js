const username = localStorage.getItem("username") || "Cutie";

document.getElementById("birthdayText").innerHTML =
`🎉 Happy Birthday ${username}! 🎂❤️`;

confetti({
    particleCount:200,
    spread:180,
    origin:{y:0.6}
});

setInterval(()=>{
confetti({
particleCount:20,
spread:100,
origin:{
x:Math.random(),
y:Math.random()-0.2
}
});
},3000);

function nextPage(){
window.location.href="gallery.html";
}