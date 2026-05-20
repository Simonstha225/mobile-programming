let balance = 10000;
const pin = "1234";

function updateBalance() {
    document.getElementById("balance").innerText =
        "Balance: " + balance;
}

function getAmount() {
    return parseFloat(document.getElementById("amount").value);
}

function deposit() {
    let amount = getAmount();
    let atmPin = prompt("Enter your pin:");

    if (atmPin === pin) {
        balance += amount;

        updateBalance();

        document.getElementById("result").innerText =
            "You have deposited: " + amount;
    } else {
        document.getElementById("result").innerText =
            "Wrong PIN";
    }
}

function withdraw() {
    let amount = getAmount();
    let atmPin = prompt("Enter your pin:");

    if (atmPin === pin) {

        if (amount > balance) {
            document.getElementById("result").innerText =
                "Insufficient balance";
        } else {
            balance -= amount;

            updateBalance();

            document.getElementById("result").innerText =
                "You have withdrawn: " + amount;
        }

    } else {
        document.getElementById("result").innerText =
            "Wrong PIN";
    }
}

let visible = false;

$(document).ready(function () {

    $("#balance").hide();

    $("#eyeIcon").click(function () {

        if (visible == false) {

            $("#balance").show();

            $("#eyeIcon").removeClass("fa-eye");
            $("#eyeIcon").addClass("fa-eye-slash");

            visible = true;

        } else {

            $("#balance").hide();

            $("#eyeIcon").removeClass("fa-eye-slash");
            $("#eyeIcon").addClass("fa-eye");

            visible = false;
        }
    });
});