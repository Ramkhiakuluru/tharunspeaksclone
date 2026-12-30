
const buybtn=document.querySelector(".buynowbtn");

const cost=[4999,9999,14999]; 
let plan=localStorage.getItem('chosen');

if(plan==='essential'){
    document.querySelector(".plan-title").innerText="Essential-Cohort 17.0";
    document.querySelector(".card-title").innerText="Essential-Cohort 17.0";
    document.querySelector(".buynowbtn").innerText=`Buy now for ₹${cost[0]}`;
}
else if(plan==='elite'){
    document.querySelector(".plan-title").innerText="Elite-Cohort 17.0";
    document.querySelector(".card-title").innerText="Elite-Cohort 17.0";
    document.querySelector(".buynowbtn").innerText=`Buy now for ₹${cost[1]}`;
}else{
    document.querySelector(".plan-title").innerText="Ultimate-Cohort 17.0";
    document.querySelector(".card-title").innerText="Ultimate-Cohort 17.0";
    document.querySelector(".buynowbtn").innerText=`Buy now for ₹${cost[2]}`;
}




buybtn.addEventListener('click',()=>{
    
    window.location.href="billingpage/bilpage.html";
}
);