function toggleMenu(){
    document.getElementById("navMenu").classList.toggle("active");
}

/* optional */
function toggleProducts(id){
    let section=document.getElementById(id);

    if(section.style.display==="flex"){
        section.style.display="none";
    }else{
        section.style.display="flex";
    }
}
function toggleMenu(){
    document.getElementById("navMenu").classList.toggle("active");
}

/* 🔥 AUTO ACTIVE NAV LINK */
const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");

    if(linkPage === currentPage){
        link.classList.add("active");
    }
});

/* 🔥 ABOUT SECTION SCROLL ANIMATION */
window.addEventListener("scroll", function(){

    const element = document.querySelector(".about-animate");

    if(!element) return;

    const position = element.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if(position < screenHeight - 100){
        element.classList.add("show");
    }

});




/* 🔥 REPEAT SCROLL ANIMATION */
document.addEventListener("DOMContentLoaded", function(){

    const element = document.querySelector(".about-animate");

    if(!element) return;

    const observer = new IntersectionObserver((entries)=>{
        entries.forEach(entry=>{
            if(entry.isIntersecting){
                entry.target.classList.add("show");
            } else {
                entry.target.classList.remove("show"); // 🔥 reset
            }
        });
    }, {
        threshold: 0.3
    });

    observer.observe(element);

});



/* 🔥 PERFECT UNIVERSAL ANIMATION */
window.addEventListener("load", function(){

    const elements = document.querySelectorAll(".animate");

    function checkScroll(){
        const triggerBottom = window.innerHeight * 0.85;

        elements.forEach(el => {
            const boxTop = el.getBoundingClientRect().top;

            if(boxTop < triggerBottom){
                el.classList.add("show");
            } else {
                el.classList.remove("show"); // repeat
            }
        });
    }

    window.addEventListener("scroll", checkScroll);

    // run once on load
    checkScroll();
});

