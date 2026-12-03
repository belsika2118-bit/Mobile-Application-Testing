from flask import Flask, render_template, request, jsonify
app = Flask(__name__)

# Demo-only in-memory account. Data resets when the server restarts.
users = {"9876543210": {"password": "123456", "name": "Arun Kumar", "balance": 25000.00}}
transactions = [
    {"type": "Credit", "amount": 5000.00, "description": "Salary"},
    {"type": "Debit", "amount": 1000.00, "description": "Shopping"}
]

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}
    phone = str(data.get("phone", "")).strip()
    password = str(data.get("password", ""))
    if phone in users and users[phone]["password"] == password:
        return jsonify(success=True, name=users[phone]["name"], balance=users[phone]["balance"])
    return jsonify(success=False, message="Invalid phone number or password"), 401

@app.route("/transfer", methods=["POST"])
def transfer():
    data = request.get_json(silent=True) or {}
    phone = str(data.get("phone", "")).strip()
    receiver = str(data.get("receiver", "")).strip()
    try:
        amount = round(float(data.get("amount", 0)), 2)
    except (ValueError, TypeError):
        return jsonify(success=False, message="Enter a valid amount"), 400
    if phone not in users:
        return jsonify(success=False, message="Please login again"), 401
    if not receiver:
        return jsonify(success=False, message="Enter receiver details"), 400
    if amount <= 0:
        return jsonify(success=False, message="Amount must be greater than zero"), 400
    if amount > users[phone]["balance"]:
        return jsonify(success=False, message="Insufficient balance"), 400
    users[phone]["balance"] = round(users[phone]["balance"] - amount, 2)
    transactions.insert(0, {"type": "Debit", "amount": amount, "description": f"Transfer to {receiver}"})
    return jsonify(success=True, balance=users[phone]["balance"], message="Transfer successful")

@app.route("/transactions")
def get_transactions():
    return jsonify(transactions)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
