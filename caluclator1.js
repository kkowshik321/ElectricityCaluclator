function calculateBill() {
    let units = document.getElementById("units").value;
    let result = document.getElementById("result");
    let bill = 0;

    if (units === "" || units < 0) {
        result.innerHTML = "<span style='color:red;'>Please enter valid units!</span>";
        return;
    }

    units = Number(units);

    
    if (units <= 100) {
        bill = units * 5;
    } else if (units <= 200) {
        bill = (100 * 5) + ((units - 100) * 7);
    } else {
        bill = (100 * 5) + (100 * 7) + ((units - 200) * 10);
    }

    
    result.innerHTML = "Your Electricity Bill is: <b>₹ " + bill + "</b>";
}
