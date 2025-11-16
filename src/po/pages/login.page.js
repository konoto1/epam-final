import MainPage from "./main.page";

class LoginPage extends MainPage {

    get username() { return $('#user-name'); }
    get password() { return $('#password'); }
    get loginBtn() { return $('#login-button'); }
    get errorMsg() { return $('[data-test="error"]'); }

    //set username value
    async setUsername(value) {
        await this.username.setValue(value);
    }

    //set password value
    async setPassword(value) {
        await this.password.setValue(value);
    }

    //clear username and password values
    async clearFieldsWithEvent() {
        await browser.execute(() => {
            const user = document.querySelector('#user-name');
            const pass = document.querySelector('#password');

            user.value = null;
            pass.value = null;

            const event = new Event('input', { bubbles: true });
            user.dispatchEvent(event);
            pass.dispatchEvent(event);
        });
    }

    async clickLogin() {
        await this.loginBtn.click();
    }

    async getErrorText() {
        await this.errorMsg.WaitForDisplayed();
        return this.errorMsg.getText();
    }
}

module.exports = LoginPage;