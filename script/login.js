document.getElementById('login-btn').addEventListener('click',function(){
    //get the mobile number
    const numberInput = document.getElementById('input-number');
    const contactNumber = numberInput.value;
    //get the pin
    const inputPin = document.getElementById('input-pin');
    const pin = inputPin.value;
    // match pin and number
    if(contactNumber=="01647523968" && pin=="1234")
    {
        //true:- Successful alert
        alert("Login Successful")
        // window.location.replace("/home.html");
        window.location.assign("/home.html");
    }
    else
    {
        // failed alert
        alert("Login Failed");
        return;
    }
})