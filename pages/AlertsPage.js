const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class AlertsPage extends BasePage {
    constructor(driver) {
        super(driver);
        this.URL = "https://the-internet.herokuapp.com/javascript_alerts";
        
        // CSS-селектори за атрибутом onclick є найнадійнішими для цієї сторінки
        this.ALERT_BTN = By.css("button[onclick='jsAlert()']");
        this.CONFIRM_BTN = By.css("button[onclick='jsConfirm()']");
        this.PROMPT_BTN = By.css("button[onclick='jsPrompt()']");
        this.RESULT = By.id("result");
    }

    async openPage() { await this.open(this.URL); }
    async clickAlert() { await this.click(this.ALERT_BTN); }
    async clickConfirm() { await this.click(this.CONFIRM_BTN); }
    async clickPrompt() { await this.click(this.PROMPT_BTN); }

    async acceptAlert() {
        const alert = await this.switchToAlert();
        await alert.accept();
    }

    async dismissAlert() {
        const alert = await this.switchToAlert();
        await alert.dismiss();
    }

    async sendTextToAlert(text) {
        const alert = await this.switchToAlert();
        await alert.sendKeys(text);
        await alert.accept();
    }

    async getResultText() {
        return await this.getText(this.RESULT);
    }
}

module.exports = AlertsPage;