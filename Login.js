let x = document.getElementById("pass");
let z = document.getElementById("heading");
function show(){
    if(x.type==="password"){
        x.type="text";
    }
    else{
        x.type="password";
    }
}
function check(){
    let name = document.getElementById("username").value;
    let password = document.getElementById("pass").value;
    if(name == null || name==0 && password == null || password == 0){
        alert("First enter the details");
    }
    else{
    if(name=="balaji" && password=="balaji123"){
        confirm("You have Login Successfully....");
    }
    else{
        alert("Invalid username or password");
    }
    // z.innerHTML=password;
}
}