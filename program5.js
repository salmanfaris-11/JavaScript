let username = "Salman";
let enteredUsername = "Salman";

let password = "JavaScript123";
let enteredPassword = "JavaScript123";

let balance = 25000;
let transactionAmount = "5000";

let accountActive = true;
let accountBlocked = false;

let transactionType = 3;

let Amount = Number(transactionAmount);

if (username === enteredUsername && password === enteredPassword) {
    if (accountActive && !accountBlocked) {
        console.log("Login Successful");
        console.log("Account Balance: " + balance);
    }
}

console.log(" ");

if (!isNaN(Amount) && Amount > 0) {
    if (Amount <= balance) {
        console.log("Withdraw: " + Amount);
        console.log("Transaction Successful");
        console.log("Balance: " + (balance - Amount));
    }
}
