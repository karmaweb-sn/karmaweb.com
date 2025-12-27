// MENU BURGER
function toggleMenu(){
  document.querySelector(".menu").classList.toggle("show");
}

// ANIMATIONS AU SCROLL
const elements = document.querySelectorAll("[data-anim]");
const observer = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add("show");
    }
  });
});
elements.forEach(el=>observer.observe(el));


const images = document.querySelectorAll(".shooting img");

function handleScroll() {
  images.forEach(img => {
    const pos = img.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      img.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", handleScroll);
handleScroll();

