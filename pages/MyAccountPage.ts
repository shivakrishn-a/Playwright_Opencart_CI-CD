import { Page, Locator } from '@playwright/test';

export class MyAccountPage {
    private readonly page: Page;

    // Locators
    private readonly lnkLogout: Locator;
    private readonly headingMyAccount: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators
        this.lnkLogout = page.getByRole('link', { name: 'Logout' });
        this.headingMyAccount = page.getByRole('heading', { name: 'My Account', level: 2 });
    }

    /**
     * Clicks the logout link
     */
    async clickLogout(): Promise<void> {
        await this.lnkLogout.click();
    }

    /**
     * Verifies the My Account page is displayed
     * @returns Promise<boolean> - true if the My Account page is displayed
     */
    async isMyAccountPageExists(): Promise<boolean> {
        try {
            return await this.headingMyAccount.isVisible();
        } catch (error) {
            console.log(`Error checking My Account page: ${error}`);
            return false;
        }
    }
}