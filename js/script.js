let menus = document.querySelector("nav");
let menuBtn = document.querySelector(".menu-btn");
let CloseBtn = document.querySelector(".close-btn");

menuBtn.addEventListener("click",function(){
  menus.classList.add("active");
})

CloseBtn.addEventListener("click",function(){
  menus.classList.remove("active");
})


const header = document.querySelector("header");
window.addEventListener("scroll",function(){
  if(this.document.documentElement.scrollTop>20){
    header.classList.add("sticky");
  }
  else{
    header.classList.remove("sticky");
  }
})

let changetxt = document.querySelector('.changetxt');
let changetxt2 = document.querySelector('.changetxt2');
let positions = ["YouTuber","Diseñadora","Marketera"];

let arrayIndex = 1;

function ChangingTxt(){
  if(arrayIndex < positions.length){
    changetxt.innerHTML = positions[arrayIndex];
    changetxt2.innerHTML = positions[arrayIndex];
    arrayIndex = arrayIndex + 1;
  }
  else{
    arrayIndex  = 0
    changetxt.innerHTML = positions[arrayIndex];
    arrayIndex = arrayIndex + 1;
  }
}

ChangingTxt();
setInterval(ChangingTxt,5000);

      var swiper = new Swiper(".mySwiper", {
        slidesPerView: 3,
        spaceBetween: 25,
        slidesPerGroup: 1,
        loop: true,
        centerSlide: true,
        fade: true,
        grabCursor: true,
        loopFillGroupWithBlank: true,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
          dynamicBullets: true,
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        
        breakpoints:{
          0:{
            slidesPerView: 1
          },
          768:{
            slidesPerView: 2
          },
          999:{
            slidesPerView: 3
          },

        },
      });


ScrollReveal({
  reset: true,
  distance: "80px",
  duration: 2500,
  delay: 350
})

ScrollReveal().reveal('.hero_content',{delay: 500, orgina: "bottom"});
ScrollReveal().reveal('.hero_img',{delay: 600, orgina: "top"});
ScrollReveal().reveal('.headings',{delay: 800, orgina: "bottom"});
ScrollReveal().reveal('.headings-white',{delay: 800, orgina: "bottom"});
ScrollReveal().reveal('.content_section',{delay: 650, orgina: "bottom"});
ScrollReveal().reveal('.img_section',{delay: 550, orgina: "top"});
ScrollReveal().reveal('.card_content',{delay: 550, orgina: "bottom"});
ScrollReveal().reveal('.skill_content',{delay: 650, orgina: "top"});
ScrollReveal().reveal('.skills_progress',{delay: 550, orgina: "bottom"});
ScrollReveal().reveal('.swiper',{delay: 550, orgina: "top"});
ScrollReveal().reveal('.contact_content',{delay: 550, orgina: "top"});
ScrollReveal().reveal('.contact_form',{delay: 550, orgina: "bottom"});
