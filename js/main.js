// assets/js/main.js
document.addEventListener('DOMContentLoaded',()=>{
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY>20) nav.style.backdropFilter='blur(6px)';
    else nav.style.backdropFilter='none';
  });
});