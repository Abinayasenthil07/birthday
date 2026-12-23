const username = localStorage.getItem("username") || "Cutie";

const text =
`Dear ${username},

Happy Birthday! 🎂❤️

I hope your day is filled with happiness, laughter, love and countless beautiful memories.

Thank you for being such a wonderful person.

Keep smiling because your smile can brighten anyone's day.

May all your dreams come true.

Enjoy every single moment today.

I am very happy to have a friend like you..!!🤗

Thank you so much for being part of my life..!!🫂🫶🏻

Happy Birthday once again! 🎉💕`;

let i = 0;

function typing(){

if(i < text.length){

document.getElementById("message").innerHTML += text.charAt(i);

i++;

setTimeout(typing,40);

}

}

typing();

function nextPage(){

window.location.href="birthday.html";

}