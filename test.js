const { Builder, By, Key, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function runTest() {
    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(new chrome.Options())
        .build();
    
    try {
        await driver.get('https://www.google.com');
        console.log('Google ana sayfası yüklendi.');

        let searchBox = await driver.findElement(By.name('q'));
        console.log('Arama çubuğu bulundu.');
        
        const searchQuery = 'Selenium';
        await searchBox.sendKeys(searchQuery, Key.RETURN);
        console.log(`'${searchQuery}' arama terimi yazıldı ve arama yapıldı.`);
        
        await driver.wait(until.titleContains(searchQuery), 9000);
        
        const pageTitle = await driver.getTitle();
        if (pageTitle.includes(searchQuery)) {
            console.log('Test Başarılı: Sayfa başlığı arama terimini içeriyor.');
        } else {
            console.log('Test Başarısız: Sayfa başlığı arama terimini içermiyor.');
            console.log(`Sayfa başlığı: ${pageTitle}`);
        }

    } catch (error) {
        console.error('Test sırasında bir hata oluştu:', error);
    } finally {
        await driver.quit();
        console.log('Tarayıcı kapatıldı.');
    }
}

runTest();