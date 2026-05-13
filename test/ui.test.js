const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const assert = require('assert');

const LoginPage = require('../pages/LoginPage');
const AlertsPage = require('../pages/AlertsPage');
const FramesPage = require('../pages/FramesPage');
const WindowsPage = require('../pages/WindowsPage');

describe('UI Tests with Selenium WebDriver', function() {
    let driver;

    // beforeEach створює НОВИЙ чистий браузер для КОЖНОГО тесту окремо
    beforeEach(async function() {
        let options = new chrome.Options();
        options.addArguments('--headless=new');
        options.addArguments('--window-size=1920,1080');
        options.addArguments('--no-sandbox');
        options.addArguments('--disable-dev-shm-usage');
        options.addArguments('--log-level=3'); 

        driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
    });

    // afterEach закриває браузер одразу після тесту
    afterEach(async function() {
        if (driver) {
            await driver.quit();
        }
    });

    it('should login with correct credentials', async function() {
        const page = new LoginPage(driver);
        await page.openPage(); 
        await page.login("tomsmith", "SuperSecretPassword!"); 
        const text = await page.getFlashText();
        assert.ok(text.includes("You logged into a secure area!")); 
    });

    it('should fail login with incorrect credentials', async function() {
        const page = new LoginPage(driver);
        await page.openPage();
        await page.login("wrong", "wrong");
        const text = await page.getFlashText();
        assert.ok(text.includes("Your username is invalid!"));
    });

    it('should handle Javascript Alerts', async function() {
        const page = new AlertsPage(driver);
        await page.openPage();

        await page.clickAlert();
        await page.acceptAlert();
        let result = await page.getResultText();
        assert.strictEqual(result, "You successfully clicked an alert");

        await page.clickPrompt();
        await page.sendTextToAlert("JS Test");
        result = await page.getResultText();
        assert.strictEqual(result, "You entered: JS Test");
    });

    it('should read text from nested frames', async function() {
        const page = new FramesPage(driver);
        await page.openPage();
        
        await page.switchToTopMiddle();
        const text = await page.getBodyText();
        
        assert.strictEqual(text, "MIDDLE");
    });

    it('should handle multiple windows', async function() {
        const page = new WindowsPage(driver);
        await page.openPage();
        const originalWindow = await driver.getWindowHandle();

        await page.clickHere();
        await page.switchToNewWindow(originalWindow);
        
        const header = await page.getHeaderText();
        assert.strictEqual(header, "New Window");

        await driver.close();
        await driver.switchTo().window(originalWindow);
        
        const oldHeader = await page.getHeaderText();
        assert.strictEqual(oldHeader, "Opening a new window");
    });
});