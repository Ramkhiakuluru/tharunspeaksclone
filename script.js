
const hamburger=document.querySelector('.js-hamburger');
let essential=document.querySelector(".essential");
let elite=document.querySelector(".elite");
let ultimate=document.querySelector(".ultimate");
essential.addEventListener('click',()=>{
    
    localStorage.setItem('chosen', 'essential');
     window.location.href = "plans/planpage.html";
});
elite.addEventListener('click',()=>{
    
    localStorage.setItem('chosen', 'elite');
     window.location.href = "plans/planpage.html";
});
ultimate.addEventListener('click',()=>{
    
    localStorage.setItem('chosen', 'ultimate');
     window.location.href = "plans/planpage.html";
});
let clicked=0;
let movebtn=document.querySelectorAll(".notcard");
let cardbtn=document.querySelectorAll(".iscard");


hamburger.addEventListener('click',() =>{
    
    
    document.querySelector('.underburger').classList.toggle('active');
 if(clicked===0){
   clicked=1;
}
   
})
movebtn.forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelector(".pricebox").scrollIntoView({ behavior: "smooth" });
    });
});
