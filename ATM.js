let userPIN = "1234";

let currentBalance = 5000;

let enterPIN = "1234";

let transactionAmount = 1000;

let selectedOperation = "Withdraw money";

let newPIN = "5678";

let operations = [
    "Withdraw money",
    "Deposit money",
    "Check the current balance",
    "Change the PIN"
];


console.log("Available Operations:");

for (let i = 0; i < operations.length; i++) {
    console.log(operations[i]);
}


if (userPIN === enterPIN) {

    console.log("Correct PIN");

    switch (selectedOperation) {

        case "Withdraw money":

            if (transactionAmount <= currentBalance) {

                currentBalance -= transactionAmount;

                console.log("Withdrawal Successful");
                console.log("Current Balance: " + currentBalance);

            } else {

                console.log("Insufficient Balance");

            }

            break;


        case "Deposit money":

            if (transactionAmount > 0) {

                currentBalance += transactionAmount;

                console.log("Deposit Successful");
                console.log("Current Balance: " + currentBalance);

            } else {

                console.log("Invalid Deposit Amount");

            }

            break;


        case "Check the current balance":

            console.log("Current Balance: " + currentBalance);

            break;


        case "Change the PIN":

            if (newPIN.length === 4) {

                userPIN = newPIN;

                console.log("PIN Changed Successfully");
                console.log("New PIN: " + userPIN);

            } else {

                console.log("PIN must contain exactly 4 digits");

            }

            break;


        default:

            console.log("Invalid Operation");

    }


} else {

    console.log("Incorrect PIN");

}