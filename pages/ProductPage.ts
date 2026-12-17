import { Page, Locator } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly headingProductName: Locator;
    private readonly txtQuantity: Locator;
    private readonly btnAddToCart: Locator;
    private readonly lblPrice: Locator;
    private readonly alertSuccess: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators
        this.headingProductName = page.getByRole('heading', { level: 1 });
        this.txtQuantity = page.getByRole('textbox', { name: 'Qty' });
        this.btnAddToCart = page.getByRole('button', { name: 'Add to Cart' });
        this.lblPrice = page.getByRole('heading', { level: 2 });
        this.alertSuccess = page.getByText('Success: You have added');
    }

    /**
     * Gets the product name displayed on the page
     * @returns Promise<string> - Product name
     */
    async getProductName(): Promise<string> {
        return await this.headingProductName.innerText();
    }

    /**
     * Sets the quantity for the product
     * @param quantity - Quantity to set
     */
    async setQuantity(quantity: string): Promise<void> {
        await this.txtQuantity.fill(quantity);
    }

    /**
     * Clicks the Add to Cart button
     */
    async clickAddToCart(): Promise<void> {
        await this.btnAddToCart.click();
    }

    /**
     * Adds the product to the cart with the given quantity
     * @param quantity - Quantity to add
     */
    async addToCart(quantity: string): Promise<void> {
        await this.setQuantity(quantity);
        await this.clickAddToCart();
    }

    /**
     * Gets the product price displayed on the page
     * @returns Promise<string> - Product price
     */
    async getPrice(): Promise<string> {
        return await this.lblPrice.innerText();
    }

    /**
     * Verifies the product details page is displayed
     * @returns Promise<boolean> - true if product details are displayed
     */
    async isProductPageExists(): Promise<boolean> {
        try {
            return await this.btnAddToCart.isVisible();
        } catch (error) {
            console.log(`Error checking product page: ${error}`);
            return false;
        }
    }

    /**
     * Verifies the add-to-cart success message is displayed
     * @returns Promise<boolean> - true if success message is displayed
     */
    async isAddToCartSuccess(): Promise<boolean> {
        try {
            return await this.alertSuccess.isVisible();
        } catch (error) {
            console.log(`Error checking add to cart success: ${error}`);
            return false;
        }
    }
}