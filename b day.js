const texts = [
    "Computer Science Student",
    "Cybersecurity Enthusiast",
    "Aspiring Software Engineer"
];

let count = 0;
let index = 0;

(function type(){

    if(count === texts.length){
        count = 0;
    }

    let currentText = texts[count];

    let letter =
    currentText.slice(0, ++index);

    document.querySelector(".typing")
    .textContent = letter;

    if(letter.length === currentText.length){

        count++;
        index = 0;

        setTimeout(type,1500);

    }else{

        setTimeout(type,100);
    }

})();
const observer =
new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document
.querySelectorAll(".hidden")
.forEach((el)=>observer.observe(el));
const counters =
document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target =
        +counter.getAttribute("data-target");

        const current =
        +counter.innerText;

        const increment =
        target / 100;

        if(current < target){

            counter.innerText =
            Math.ceil(current + increment);

            setTimeout(updateCounter,20);

        }else{

            counter.innerText = target;

        }

    };
    

    updateCounter();

});
const birthday = new Date("June 14, 2026 00:00:00").getTime();

function updateCountdown(){

    const now = new Date().getTime();
    const distance = birthday - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

}

setInterval(updateCountdown, 1000);
updateCountdown();
window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    const scrolled = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width = scrolled + "%";

});
const terminalInput =
document.getElementById("terminal-input");

const terminalOutput =
document.getElementById("terminal-output");

if(terminalInput){

terminalInput.addEventListener("keydown",(e)=>{

if(e.key === "Enter"){

const command =
terminalInput.value.toLowerCase();

terminalOutput.innerHTML +=
`guest@hybrid:~$ ${command}<br>`;

switch(command){

case "help":

terminalOutput.innerHTML += `
Available commands:<br>
about<br>
skills<br>
projects<br>
goal<br>
contact<br>
clear<br><br>
`;

break;

case "about":

terminalOutput.innerHTML += `
I am Abdul Malik Arogundade,
a Computer Science student and
Cybersecurity enthusiast.<br><br>
`;

break;

case "skills":

terminalOutput.innerHTML += `
HTML<br>
CSS<br>
JavaScript<br>
Python<br>
Linux<br>
Cybersecurity<br><br>
`;

break;

case "projects":

terminalOutput.innerHTML += `
Portfolio Website<br>
Landing Page<br>
Cybersecurity Notes<br><br>
`;

break;

case "goal":

terminalOutput.innerHTML += `
Become a Computer Scientist,
Cybersecurity Professional,
and Software Engineer.<br><br>
`;

break;

case "contact":

terminalOutput.innerHTML += `
Email:
abdulmalikarogundade61@gmail.com<br><br>
`;

break;

case "clear":

terminalOutput.innerHTML = "";

break;

default:

terminalOutput.innerHTML +=
`Command not found.<br>
Type help.<br><br>`;

}

terminalInput.value = "";

terminalOutput.scrollTop =
terminalOutput.scrollHeight;

}

});

}

