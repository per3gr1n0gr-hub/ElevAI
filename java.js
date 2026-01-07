let index = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
function mostrar(i){
    slides.forEach(s => s.classList.remove("activo"));
    dots.forEach(d => d.classList.remove("activo"));

    slides[i].classList.add("activo");
    dots[i].classList.add("activo");
}
function next(){
    index++;
    if(index >= slides.length) index = 0;
    mostrar(index);
}
setInterval(next, 4000);
dots.forEach((dot, i)=>{
    dot.addEventListener("click", ()=>{
    index = i;
    mostrar(i);
    });
});
