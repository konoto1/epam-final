# WebdriverIO Login Tests (Beginner Project)

This is a simple test automation project using **WebdriverIO**, **Mocha**, and the **Page Object Model (POM)**.  
The tests interact with the login page on https://www.saucedemo.com/.

---

## 🚀 How to Install

1. Install **Node.js 18+**
2. Install project dependencies:

```bash
npm install

▶️ How to Run the Tests

Just run:

npm test

The tests run in Chrome and Firefox (configured in wdio.conf.js).

🧪 What the Tests Do

The project tests 3 login scenarios:

Login with empty username → should show “Username is required”

Login with empty password → should show “Password is required”

Login with valid credentials → should open the inventory page

These tests are located in:

src/specs/test.spec.js
```
