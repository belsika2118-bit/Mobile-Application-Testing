SMARTBANK MOBILE APPLICATION TESTING - WEEK 14
================================================

Project purpose
---------------
A responsive mobile web application for practicing Week 14 mobile testing:
Android vs iOS browser checks, app types, opening/removing a home-screen shortcut,
functional and UI testing, device/resolution/orientation compatibility,
network testing, interruptions, battery observations and usability.

IMPORTANT SCOPE LIMITATION
--------------------------
This ZIP contains a Flask-powered responsive WEB application, not a native
Android APK or iOS IPA. Test it in Chrome on Android and Safari on iOS.
Native OS installation, native permissions and native push notifications are
outside this demo's scope.

Requirements
------------
- Python 3.10+
- Chrome, Safari or another modern browser
- Android phone and/or iPhone (optional; desktop browser also works)

Setup
-----
1. Extract this ZIP and open the folder in VS Code.
2. Open a terminal in this folder.
3. Optional virtual environment:
   python -m venv venv
   Windows CMD: venv\\Scripts\\activate.bat
   If PowerShell blocks activation, use Command Prompt or skip activation.
4. Install:
   pip install -r requirements.txt
5. Run:
   python app.py
6. On the computer, visit http://127.0.0.1:5000/
7. For phone testing, connect phone and computer to the same Wi-Fi.
   Run ipconfig on Windows, find the computer's IPv4 address, then open:
   http://COMPUTER_IPV4_ADDRESS:5000/

Demo login
----------
Phone: 9876543210
Password: 123456

Demo behavior
-------------
- Starting balance: INR 25,000
- Login and invalid-login feedback
- Money transfer with positive amount and sufficient-balance checks
- Transaction history refresh
- Logout
- Data is stored in memory and resets when the server restarts.
- No real money is moved. Never use real banking credentials.

Project files
-------------
app.py                  Flask routes and demo data
requirements.txt        Python dependency
templates/index.html    Mobile-friendly app layout
static/style.css        Responsive styling and orientation rules
static/script.js        Login, transfer, history and logout behavior
TEST_CASES.csv          Manual test case sheet
TESTING_GUIDE.txt       Platform, device, network, interruption, battery and usability guide

Security note
-------------
This is a learning demo, not production banking software. It has no secure
authentication, database persistence, encryption or real transaction system.
Flask debug mode is for local development only. Use a trusted local network.
