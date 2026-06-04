const fName = document.getElementById("firstName")
const lName = document.getElementById("lastName")
const eMail = document.getElementById("email")
const getPassword = document.getElementById("password")

const createAccount = document.querySelector(".createAcc")

const choosePlanBtn = document.querySelector(".chooseBtn1")
const selectedplan1 = document.querySelector(".freePlan")
const selectedplan2 = document.querySelector(".proPlan")
const selectedplan3 = document.querySelector(".immersivePlan")

let plan = ""
let level = ""


const fullname = []
const Emails = []
const Passwords = []
const Plans = []
const Levels = []

createAccount.addEventListener("click", ()=>{
    if(fName.value ===""){
        alert("Enter a vaild name")
    }
    else if(fName.value == lName.value){
        alert(`Please enter the valid first name and last name`)
    }
    else if(eMail.value ===""){
        alert("enter a vaild email")
    }
    else if(getPassword.value ===""){
        alert("enter a vaild password")
    }
    else{
    
     if(plan == ""){
        alert("Please select a plan")
        if(level == ""){
        alert("Please select a level")
    }
    }
    else{
        
       
        fullname.push(fName.value+" "+lName.value)
        localStorage.setItem("FullName", JSON.stringify(fullname))

        Emails.push(eMail.value)
        localStorage.setItem("Email",JSON.stringify(Emails))

    
        Passwords.push(getPassword.value)
        localStorage.setItem("Password",JSON.stringify(Passwords))
        
        Levels.push(level)
        localStorage.setItem("Level", JSON.stringify(Levels))

        Plans.push(plan)
        localStorage.setItem("Plan",JSON.stringify(Plans))

        window.location.href = "././index.html"
    }
    }
})

const N5 = document.getElementById("n5Btn")
N5.addEventListener("click" , ()=>{
    N5.style.backgroundColor = "#e000d594" 
    
    N4.style.backgroundColor = "#fff"
    N3.style.backgroundColor = "#fff"
    N2.style.backgroundColor = "#fff"
    N1.style.backgroundColor = "#fff"
    unknown.style.backgroundColor ="#fff"

    level = "N5"
    
})
const N4 = document.getElementById("n4Btn")
N4.addEventListener("click" , ()=>{
    N4.style.backgroundColor = "#e000d594"
    
    N5.style.backgroundColor = "#fff"
    N3.style.backgroundColor = "#fff"
    N2.style.backgroundColor = "#fff"
    N1.style.backgroundColor = "#fff"
    unknown.style.backgroundColor ="#fff"  

    level = "N4"

})
const N3 = document.getElementById("n3Btn")
N3.addEventListener("click" , ()=>{
    N3.style.backgroundColor = "#e000d594"

    N5.style.backgroundColor = "#fff"
    N4.style.backgroundColor = "#fff"
    N2.style.backgroundColor = "#fff"
    N1.style.backgroundColor = "#fff"
    unknown.style.backgroundColor ="#fff"

    level = "N3"

})
const N2 = document.getElementById("n2Btn")
N2.addEventListener("click" , ()=>{
    N2.style.backgroundColor = "#e000d594"
    
    N5.style.backgroundColor = "#fff"
    N4.style.backgroundColor = "#fff"
    N3.style.backgroundColor = "#fff"
    N1.style.backgroundColor = "#fff"
    unknown.style.backgroundColor ="#fff"

    level = "N2"
})
const N1 = document.getElementById("n1Btn")
N1.addEventListener("click" , ()=>{
    N1.style.backgroundColor = "#e000d594"

    N5.style.backgroundColor = "#fff"
    N4.style.backgroundColor = "#fff"
    N3.style.backgroundColor = "#fff"
    N2.style.backgroundColor = "#fff"
    unknown.style.backgroundColor ="#fff"

    level = "N1"
})
const unknown = document.getElementById("unKBtn")
unknown.addEventListener("click" , ()=>{
    unknown.style.backgroundColor = "#e000d549" 

    N5.style.backgroundColor = "#fff"
    N4.style.backgroundColor = "#fff"
    N3.style.backgroundColor = "#fff"
    N2.style.backgroundColor = "#fff"
    N1.style.backgroundColor = "#fff"

    level = "Unknoen"
})


choosePlanBtn.addEventListener("click",function(){
    document.querySelector(".signupForm").scrollIntoView({
    behavior: "smooth",
    block: "start"
});
})



selectedplan1.addEventListener("click", function() {
    selectedplan1.classList.add("selected")
    selectedplan2.classList.remove("selected")
    selectedplan3.classList.remove("selected")
    
    plan = "free"
    
})

selectedplan2.addEventListener("click", function(){
    selectedplan2.classList.add("selected")
    selectedplan1.classList.remove("selected")
    selectedplan3.classList.remove("selected")

    plan = "pro"
})

selectedplan3.addEventListener("click",function(){
    selectedplan3.classList.add("selected")
    selectedplan2.classList.remove("selected")
    selectedplan1.classList.remove("selected")

    plan = "immsersive"

})