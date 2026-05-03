
import { BasePage } from './loginPage';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);

    this.searchBox = page.getByPlaceholder('Search for products');
    this.closePopup = page.locator('button:has-text("✕")');
  }

  async open() {
    await this.navigate('/');
  }

  async closeLoginPopup() {
    if (await this.closePopup.isVisible()) {
      await this.closePopup.click();
    }
  }

  async searchProduct(productName) {
    await this.fill(this.searchBox, productName);
    await this.page.keyboard.press('Enter');
  }
}