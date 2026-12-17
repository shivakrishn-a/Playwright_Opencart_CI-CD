import { Page, Locator } from '@playwright/test';

export class AdminCustomerEditPage {
    private readonly page: Page;

    // Locators
    private readonly txtFirstname: Locator;
    private readonly txtLastname: Locator;
    private readonly txtEmail: Locator;
    private readonly ddStatus: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators
        this.txtFirstname = page.locator('input[name="firstname"]');
        this.txtLastname = page.locator('input[name="lastname"]');
        this.txtEmail = page.locator('input[name="email"]');
        this.ddStatus = page.locator('select[name="status"]');
    }

    /**
     * Returns the First Name value from the customer details form
     */
    async getFirstname(): Promise<string> {
        return await this.txtFirstname.inputValue();
    }

    /**
     * Returns the Last Name value from the customer details form
     */
    async getLastname(): Promise<string> {
        return await this.txtLastname.inputValue();
    }

    /**
     * Returns the Email value from the customer details form
     */
    async getEmail(): Promise<string> {
        return await this.txtEmail.inputValue();
    }

    /**
     * Returns the selected status text (for example, "Enabled")
     */
    async getStatusText(): Promise<string> {
        return await this.ddStatus.evaluate(
            (select) => (select as HTMLSelectElement).options[(select as HTMLSelectElement).selectedIndex].text
        );
    }

    /**
     * Verifies the customer details page is displayed
     * @returns Promise<boolean> - true if the first name field is visible
     */
    async isCustomerDetailsPageExists(): Promise<boolean> {
        try {
            return await this.txtFirstname.isVisible();
        } catch (error) {
            console.log(`Error checking customer details page: ${error}`);
            return false;
        }
    }
}
