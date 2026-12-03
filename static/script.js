let currentPhone = "";

async function login() {
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");
    if (!/^\\d{10}$/.test(phone) || !password) {
        showMessage(message, "Enter a valid 10-digit phone number and password.", false);
        return;
    }
    try {
        const response = await fetch("/login", {
            method: "POST", headers: {"Content-Type": "application/json"},
            body: JSON.stringify({phone, password})
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Login failed");
        currentPhone = phone;
        document.getElementById("loginSection").hidden = true;
        document.getElementById("dashboard").hidden = false;
        document.getElementById("username").textContent = data.name;
        document.getElementById("balance").textContent = Number(data.balance).toFixed(2);
        loadTransactions();
    } catch (error) {
        showMessage(message, error.message || "Network error. Try again.", false);
    }
}

async function transferMoney() {
    const receiver = document.getElementById("receiver").value.trim();
    const amount = document.getElementById("amount").value;
    const message = document.getElementById("transferMessage");
    if (!receiver || amount === "" || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
        showMessage(message, "Enter a receiver and an amount greater than zero.", false);
        return;
    }
    try {
        const response = await fetch("/transfer", {
            method: "POST", headers: {"Content-Type": "application/json"},
            body: JSON.stringify({phone: currentPhone, receiver, amount})
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Transfer failed");
        document.getElementById("balance").textContent = Number(data.balance).toFixed(2);
        document.getElementById("receiver").value = "";
        document.getElementById("amount").value = "";
        showMessage(message, data.message, true);
        await loadTransactions();
    } catch (error) {
        showMessage(message, error.message || "Network error.", false);
    }
}

async function loadTransactions() {
    const list = document.getElementById("transactionList");
    try {
        const response = await fetch("/transactions");
        if (!response.ok) throw new Error("Unable to load transactions");
        const data = await response.json();
        list.replaceChildren();
        if (!data.length) { list.textContent = "No transactions found."; return; }
        data.forEach(item => {
            const row = document.createElement("div");
            row.className = "transaction";
            const title = document.createElement("strong");
            title.textContent = item.description;
            const details = document.createElement("p");
            details.textContent = `${item.type} : ₹${Number(item.amount).toFixed(2)}`;
            row.append(title, details);
            list.appendChild(row);
        });
    } catch (error) { list.textContent = error.message; }
}

function logout() {
    currentPhone = "";
    document.getElementById("dashboard").hidden = true;
    document.getElementById("loginSection").hidden = false;
    document.getElementById("password").value = "";
    document.getElementById("loginMessage").textContent = "";
    document.getElementById("transferMessage").textContent = "";
}

function showMessage(element, message, success) {
    element.textContent = message;
    element.className = success ? "success" : "error";
}
