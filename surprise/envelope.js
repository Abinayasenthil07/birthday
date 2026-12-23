function openLetter(){

const top=document.querySelector(".top");

top.classList.add("open");

setTimeout(function(){

window.location.href="letter.html";

},2000);

}