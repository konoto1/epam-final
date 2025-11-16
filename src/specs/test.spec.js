const MainPage = require('./../po/pages/main.page');
const LoginPage = require('./../po/pages/login.page');
const mainPage = new MainPage();
const loginPage = new LoginPage();

describe("Login page", () => {

    beforeEach(async () => {
        await mainPage.open();
    })

    it("Login with empty credentials", async () => {

        //set desired value to username and password
        await loginPage.setUsername('aaa');
        await loginPage.setPassword('aaa');


        //clear values off username and password
        await loginPage.clearFieldsWithEvent();

        //click logint Button
        await loginPage.clickLogin();

        //check for expected error message
        await expect(loginPage.errorMsg).toHaveText('Epic sadface: Username is required');
    });

    it("Login with empty password", async () => {

        //set desired value to username and password
        await loginPage.setUsername('aaa');
        await loginPage.setPassword('aaa');

        // Clear only password
        await browser.execute(() => {
            const pass = document.querySelector('#password');
            pass.value = null;
            pass.dispatchEvent(new Event('input', { bubbles: true }));
        });

        //click logint Button
        await loginPage.clickLogin();

        //check for expected error message
        await expect(loginPage.errorMsg)
            .toHaveText('Epic sadface: Password is required');
    });

    it("Login with valid credentials and check for correct title", async () => {

        //set valid username and password credentials
        await loginPage.setUsername('standard_user');
        await loginPage.setPassword('secret_sauce');

        //click login button
        await loginPage.clickLogin();

        //check for expected title
        await expect(browser).toHaveTitle('Swag Labs');

    });

});