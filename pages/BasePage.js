const { until } = require('selenium-webdriver');

class BasePage {
    constructor(driver) {
        this.driver = driver;
        this.timeout = 10000;
    }

    async open(url) {
        await this.driver.get(url);
    }

    async find(locator) {
        return await this.driver.wait(until.elementLocated(locator), this.timeout);
    }

    async click(locator) {
        const el = await this.find(locator);
        await this.driver.wait(until.elementIsVisible(el), this.timeout);
        await this.driver.wait(until.elementIsEnabled(el), this.timeout);
        await el.click();
    }

    async type(locator, text) {
        const el = await this.find(locator);
        await this.driver.wait(until.elementIsVisible(el), this.timeout);
        await el.clear();
        await el.sendKeys(text);
    }

    async getText(locator) {
        const el = await this.find(locator);
        await this.driver.wait(until.elementIsVisible(el), this.timeout);
        return await el.getText();
    }

    async switchToAlert() {
        await this.driver.wait(until.alertIsPresent(), this.timeout);
        return await this.driver.switchTo().alert();
    }

    async switchToFrame(frameNameOrId) {
        const frame = await this.find(frameNameOrId);
        await this.driver.switchTo().frame(frame);
    }

    async switchToDefaultContent() {
        await this.driver.switchTo().defaultContent();
    }

    async switchToNewWindow(originalWindow) {
        await this.driver.wait(async () => {
            const handles = await this.driver.getAllWindowHandles();
            return handles.length > 1;
        }, this.timeout);
        
        const handles = await this.driver.getAllWindowHandles();
        for (let handle of handles) {
            if (handle !== originalWindow) {
                await this.driver.switchTo().window(handle);
                break;
            }
        }
    }
}

module.exports = BasePage;