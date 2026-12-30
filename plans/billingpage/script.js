
//form validation 
let Name=document.querySelector("#name");
let Email=document.querySelector("#email");
let Phone=document.querySelector("#phone");
let nameregex=/^[a-zA-Z ]{2,30}$/;
let emailregex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
let phoneregex=/^\d{10}$/;
let isValid=true;
function Event(e){

}


document.querySelector("form").addEventListener("submit",function Event(e){
   
    e.preventDefault();
    isValid=true;
    document.querySelector("#nameerror").textContent="";
    document.querySelector("#emailerror").textContent="";
    document.querySelector("#phoneerror").textContent="";
    let nameerror=nameregex.test(Name.value);
    let emailerror=emailregex.test(Email.value);
    let phoneerror=phoneregex.test(Phone.value);
    
     
    if(!nameerror){
    document.querySelector("#nameerror").style.display="block";
    document.querySelector("#nameerror").textContent="name should be in proper format";
    isValid=false;
       
        

       
    }
    if(!emailerror){
        document.querySelector("#emailerror").style.display="block";
        document.querySelector("#emailerror").textContent="email should be in proper format";
        isValid=false;
    }
    if(!phoneerror){
        document.querySelector("#phoneerror").style.display="block";
        document.querySelector("#phoneerror").textContent="phone number should be in proper format";
        isValid=false;
    }
    
    if(isValid){
        
        document.querySelector(".message").style.display="block";
        document.querySelector(".message").textContent="Form submitted successfully!";
        document.querySelector(".backcard").style.display="block";
    }
    

});