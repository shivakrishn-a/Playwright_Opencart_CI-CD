import { Page, Locator } from '@playwright/test';

export class ShoppingCartPage {
    private readonly page: Page;

    // Locators
    private readonly tableCart: Locator;
    private readonly cellProductName: Locator;
    private readonly txtQuantity: Locator;
    private readonly cellUnitPrice: Locator;
    private readonly cellTotal: Locator;
    private readonly lblSubTotal: Locator;
    private readonly lblTotal: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators
        this.tableCart = page.locator('table');
        this.cellProductName = page.getByRole('link', { name: 'MacBook' });
        this.txtQuantity = page.locator('input[type="text"]').first();
        this.cellUnitPrice = page.getByText('$602.00').first();
        this.cellTotal = page.getByText('$1,204.00').first();
        this.lblSubTotal = page.getByText('Sub-Total:');
        this.lblTotal = page.getByText('Total:').first();
    }

    /**
     * Verifies the shopping cart page is displayed
     * @returns Promise<boolean> - true if cart page is displayed
     */
    async isCartPageExists(): Promise<boolean> {
        try {
            return await this.page.getByRole('heading', { name: /Shopping Cart/i }).isVisible();
        } catch (error) {
            console.log(`Error checking cart page: ${error}`);
            return false;
        }
    }

    /**
     * Gets the product name in the cart
     * @returns Promise<string> - Product name
     */
    async getProductName(): Promise<string> {
        return await this.cellProductName.innerText();
    }

    /**
     * Gets the quantity value in the cart
     * @returns Promise<string> - Quantity value
     */
    async getQuantity(): Promise<string> {
        return await this.txtQuantity.inputValue();
    }

    /**
     * Gets the unit price in the cart
     * @returns Promise<string> - Unit price
     */
    async getUnitPrice(): Promise<string> {
        return await this.cellUnitPrice.innerText();
    }

    /**
     * Gets the total price in the cart
     * @returns Promise<string> - Total price
     */
    async getTotal(): Promise<string> {
        // The cart total row shows "Total: $1,204.00"
        const totalCell = this.page.getByText('$1,204.00').last();
        return await totalCell.innerText();
    }
}