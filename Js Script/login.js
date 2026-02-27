


document.getElementById("login-btn").addEventListener("click", function () {

    // 1.get the mobile Number input
    const numberInput = document.getElementById("input-number");
    const contactNumber = numberInput.value;
    console.log(contactNumber);

    // 2.get the pin input
    const inputPin = document.getElementById("input-pin");
    const pin = inputPin.value;
    console.log(pin);

    // 3.match pin and mobile Number
    if (contactNumber == "01704083513" && pin == "1234") {

        // 3-1.if ture---alert homepage
        alert("login succesfully")

        // window.location.replace("/home.html");
        window.location.assign("/home.html");

        // 3-2..flase---alert--return
    } else {
        alert("failer login")
        return;
    }
})

