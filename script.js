let accounts = {};
let accountNumber = 1001;

// CREATE ACCOUNT (Savings Account)
function createAccount() {
    let name = document.getElementById("name").value;
    let balance = Number(document.getElementById("balance").value);

    if (name === "" || balance <= 0) {
        show("❌ Invalid input");
        return;
    }

    accounts[accountNumber] = {
        name: name,
        balance: balance
    };

    show("✅ Account created successfully! Account No: " + accountNumber);
    accountNumber++;
}

// DEPOSIT
function deposit() {
    let acc = document.getElementById("depAcc").value;
    let amt = Number(document.getElementById("depAmt").value);

    if (!accounts[acc]) {
        show("❌ Account not found");
        return;
    }

    if (amt <= 0) {
        show("❌ Invalid amount");
        return;
    }

    accounts[acc].balance += amt;
    show("✅ Deposit successful. New Balance: " + accounts[acc].balance);
}

// WITHDRAW
function withdraw() {
    let acc = document.getElementById("withAcc").value;
    let amt = Number(document.getElementById("withAmt").value);

    if (!accounts[acc]) {
        show("❌ Account not found");
        return;
    }

    if (amt <= 0 || amt > accounts[acc].balance) {
        show("❌ Insufficient balance");
        return;
    }

    accounts[acc].balance -= amt;
    show("✅ Withdrawal successful. New Balance: " + accounts[acc].balance);
}

// TRANSFER
function transfer() {
    let from = document.getElementById("fromAcc").value;
    let to = document.getElementById("toAcc").value;
    let amt = Number(document.getElementById("transAmt").value);

    if (!accounts[from] || !accounts[to]) {
        show("❌ One or both accounts not found");
        return;
    }

    if (amt <= 0 || amt > accounts[from].balance) {
        show("❌ Transfer failed");
        return;
    }

    accounts[from].balance -= amt;
    accounts[to].balance += amt;

    show("✅ Transfer successful");
}

// EMI CALCULATION
function calculateEMI() {
    let p = Number(document.getElementById("p").value);
    let r = Number(document.getElementById("r").value);
    let t = Number(document.getElementById("t").value);

    let monthlyRate = r / (12 * 100);
    let months = t * 12;

    let emi = (p * monthlyRate * Math.pow(1 + monthlyRate, months)) /
              (Math.pow(1 + monthlyRate, months) - 1);

    show("📌 Monthly EMI: " + emi.toFixed(2));
}

// OUTPUT
function show(msg) {
    document.getElementById("output").innerText = msg;
}
