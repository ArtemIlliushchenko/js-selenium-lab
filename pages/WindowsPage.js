const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class WindowsPage extends BasePage {
    constructor(driver) {
        super(driver);
        this.URL = "https://the-internet.herokuapp.com/windows";
        this.CLICK_HERE = By.css("a[href='/windows/new']");
        this.HEADER = By.tagName("h3");
    }

    async openPage() { await this.open(this.URL); }
    async clickHere() { await this.click(this.CLICK_HERE); }
    async getHeaderText() { return await this.getText(this.HEADER); }
}

module.exports = WindowsPage;