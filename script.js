// Mobile Menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav-links");

if(menuBtn && nav){
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}

// Sticky Navbar
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(header){
        header.classList.toggle("sticky", window.scrollY > 80);
    }

});

// Scroll Reveal
const revealElements = document.querySelectorAll(
".hero-text, .hero-image, .brands, .section-title, .car-card, .feature-card, .about-image, .about-content, .testimonial-card, .contact-info, .contact-form"
);

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{threshold:.2});

revealElements.forEach(el=>observer.observe(el));

// Scroll To Top
const topBtn = document.getElementById("scrollTop");

if(topBtn){

    window.addEventListener("scroll",()=>{

        if(window.scrollY>500){

            topBtn.classList.add("show");

        }else{

            topBtn.classList.remove("show");

        }

    });

    topBtn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}
