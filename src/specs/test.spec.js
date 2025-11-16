// Visit 
// 1. https://www.saucedemo.com/
// 2. Check empty username input field
// 3. Check empty password input field

describe("Login page", () => {

    beforeEach(async () => {
        await browser.url("/");
    })

    it("Login with empty credentials", async () => {

        //set desired value to username and password
        await $('#user-name').setValue('aaa');
        await $('#password').setValue('aaa');

        await $('#user-name').clearValue();
        await $('#password').clearValue();

        //clear values off username and password
        await browser.execute(() => {
            const user = document.querySelector('#user-name');
            const pass = document.querySelector('#password');

            user.value = null;
            pass.value = null;

            const event = new Event('input', { bubbles: true });
            user.dispatchEvent(event);
            pass.dispatchEvent(event);
        });


        // click the login button
        await $('#login-button').click();

        const elem = await $('[data-test="error"]');
        await expect(elem).toHaveText('Epic sadface: Username is required')

    });

    it("Login with empty password", async () => {

        //set desired value to username and password
        await $('#user-name').setValue('aaa');
        await $('#password').setValue('aaa');

        await $('#password').clearValue();

        //clear password values
        await browser.execute(() => {
            const pass = document.querySelector('#password');

            pass.value = null;

            const event = new Event('input', { bubbles: true });
            pass.dispatchEvent(event);
        });


        // click the login button
        await $('#login-button').click();

        const elem = await $('[data-test="error"]');
        await expect(elem).toHaveText('Epic sadface: Password is required');

    });

    it("Login with valid credentials and check for correct title", async () => {

        //set valid value to username and password
        await $('#user-name').setValue('standard_user');
        await $('#password').setValue('secret_sauce');


        // click the login button
        await $('#login-button').click();

        await expect(browser).toHaveTitle('Swag Labs');

    });

});