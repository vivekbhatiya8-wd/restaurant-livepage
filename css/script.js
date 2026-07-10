// =====================
// PRELOADER
// =====================

window.addEventListener("load",()=>{

const loader=document.querySelector(".loader");

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},500);

});

// =====================
// SCROLL TOP
// =====================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="flex";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// =====================
// NAVBAR
// =====================

window.addEventListener("scroll",()=>{

const nav=document.querySelector(".custom-navbar");

if(window.scrollY>60){

nav.style.background="#08111f";

}else{

nav.style.background="rgba(15,23,42,.72)";

}

});