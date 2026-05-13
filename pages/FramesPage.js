const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

class FramesPage extends BasePage {
    constructor(driver) {
        super(driver);
        this.URL = "https://the-internet.herokuapp.com/nested_frames";
        this.FRAME_TOP = By.css("frame[name='frame-top']");
        this.FRAME_MIDDLE = By.css("frame[name='frame-middle']");
        this.BODY = By.tagName("body");
    }

    async openPage() { await this.open(this.URL); }

    async switchToTopMiddle() {
        await this.switchToDefaultContent();
        await this.switchToFrame(this.FRAME_TOP);
        await this.switchToFrame(this.FRAME_MIDDLE);
    }

    async getBodyText() {
        return await this.getText(this.BODY);
    }
}

module.exports = FramesPage;