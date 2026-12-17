import { Page, Locator } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly lnkMyAccount: Locator;
    private readonly lnkRegister: Locator;
    private readonly lnkLogin: Locator;
    private readonly txtSearch: Locator;
    private readonly btnSearch: Locator;
    private readonly lnkShoppingCart: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.lnkMyAccount = page.getByRole('link', { name: ' My Account' });
        this.lnkRegister = page.getByRole('link', { name: 'Register' });
        this.lnkLogin = page.getByRole('link', { name: 'Login' });
        this.txtSearch = page.getByPlaceholder('Search');
        this.btnSearch = page.getByRole('button', { name: '' });
        this.lnkShoppingCart = page.getByRole('link', { name: /Shopping Cart/i });
    }

    /**
     * Clicks the My Account menu link
     */
    async clickMyAccount(): Promise<void> {
        await this.lnkMyAccount.click();
    }

    /**
     * Clicks the Register link from the My Account dropdown
     */
    async clickRegister(): Promise<void> {
        await this.lnkRegister.click();
    }

    /**
     * Clicks the Login link from the My Account dropdown
     */
    async clickLogin(): Promise<void> {
        await this.lnkLogin.click();
    }

    /**
     * Navigates to the registration page via My Account menu
     */
    async navigateToRegister(): Promise<void> {
        await this.clickMyAccount();
        await this.clickRegister();
    }

    /**
     * Navigates to the login page via My Account menu
     */
    async navigateToLogin(): Promise<void> {
        await this.clickMyAccount();
        await this.clickLogin();
    }

    /**
     * Enters a product name in the search box and submits the search
     * @param productName - Name of the product to search
     */
    async searchProduct(productName: string): Promise<void> {
        await this.txtSearch.fill(productName);
        await this.btnSearch.click();
    }

    /**
     * Opens the shopping cart
     */
    async openShoppingCart(): Promise<void> {
        await this.lnkShoppingCart.click();
    }
}