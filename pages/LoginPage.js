const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class LoginPage extends BasePage {
    constructor(driver) {
        super(driver);
        this.URL = "https://the-internet.herokuapp.com/login";
        this.USERNAME = By.id("username");
        this.PASSWORD = By.id("password");
        this.LOGIN_BTN = By.css("button[type='submit']");
        this.FLASH = By.id("flash");
    }

    async openPage() {
        await this.open(this.URL);
    }

    async login(username, password) {
        await this.type(this.USERNAME, username);
        await this.type(this.PASSWORD, password);
        await this.click(this.LOGIN_BTN);
    }

    async getFlashText() {
        return await this.getText(this.FLASH);
    }
}

module.exports = LoginPage;