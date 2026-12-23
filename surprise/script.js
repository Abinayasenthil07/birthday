let username = localStorage.getItem("username") || "Cutie";

document.getElementById("welcome").innerHTML =
"HEY!! " + username + " ❤️";

document.getElementById("yesBtn").onclick = function(){

window.location.href="page2.html";

};

document.getElementById("noBtn").onclick = function(){

window.location.href="no.html";

};