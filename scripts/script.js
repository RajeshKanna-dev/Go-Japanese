const getMail  = document.getElementById("Email-field")
const getPassword = document.getElementById("Password-field")

const Perror = document.getElementById("passwordError")
const Eerror = document.getElementById("emailError")

const MailFromStorage = JSON.parse(localStorage.getItem("Email")) || []
const PasswordsFromStorage = JSON.parse(localStorage.getItem("Password")) || []

const togglePasswordImg = document.getElementById("toggle-eyeImg")
const eyeopen = "./images/eyeopen.png"
const eyeclosed = "./images/eyeclosed.png"

const LoginBtn = document.querySelector(".LogIn-btn")
const getStartBtn = document.querySelector(".GetStart-btn")

togglePasswordImg.addEventListener("click", function () {
     if (getPassword.type === "password") {
        getPassword.type = "text";              
        togglePasswordImg.src = eyeopen;        
    } else {
        getPassword.type = "password";          
        togglePasswordImg.src = eyeclosed;      
    }
});

const SiginBtn = document.getElementById("Signin")
SiginBtn.addEventListener("click",function(){
    let emailfound = false
    let passwordMatch = false
    for( let i = 0 ; i < MailFromStorage.length ; i++){
        if(getMail.value == MailFromStorage[i]){
            emailfound = true 
            if (getPassword.value == PasswordsFromStorage[i]){
                passwordMatch = true
            }
            break
        }
    }

    if(emailfound && passwordMatch){
        
          window.location.href = "././home.html"
    }
    else if(emailfound && !passwordMatch){
        Eerror.innerText = ""
        Perror.innerHTML = `<p id="passwordError">Invalid password</p>`
    }
    else{
        Eerror.innerHTML = ` <p id="emailError">Email not found <a href ="././signup.html">Signup → </a> </p>`
    }
})
const googleLogin = document.getElementById("Googlelogin")

googleLogin.addEventListener("click",function(){
    const popup = document.getElementById("popupCont")
    popup.style.display = "block"
    setTimeout(()=>{popup.style.display = "none"} ,1000) 
})

LoginBtn.addEventListener("click",function(){
    document.getElementById("loginSection").scrollIntoView({
    behavior: "smooth",
    block: "start"
});
})

getStartBtn.addEventListener("click",function(){
    document.getElementById("loginSection").scrollIntoView({
    behavior: "smooth",
    block: "start"
});
})

// export const usermail = document.getElementById("Email-field")