const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// Navbar background on scroll

window.addEventListener("scroll", () => {

const header = document.querySelector("header");

if(window.scrollY > 80){
    header.style.background = "#000";
}else{
    header.style.background = "rgba(0,0,0,.4)";
}

});

// Fade animation

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(80px)";
card.style.transition=".8s";

observer.observe(card);

});