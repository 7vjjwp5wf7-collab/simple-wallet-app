let balance = 1000;

function deposit() {
    let amount = Number(document.getElementById("amount").value);
    
    if (amount <= 0) {
        showMessage("Enter a valid amount", "red");
        return;
    }

    balance += amount;
    updateBalance();
    showMessage("Amount deposited successfully!", "green");
}

function withdraw() {
    let amount = Number(document.getElementById("amount").value);

    if (amount <= 0) {
        showMessage("Enter a valid amount", "red");
        return;
    }

    if (amount > balance) {
        showMessage("Insufficient balance!", "red");
        return;
    }

    balance -= amount;
    updateBalance();
    showMessage("Amount withdrawn successfully!", "green");
}

function updateBalance() {
    document.getElementById("balance").innerText = balance;
    document.getElementById("amount").value = "";
}

function showMessage(text, color) {
    let msg = document.getElementById("message");
    msg.innerText = text;
    msg.style.color = color;
}