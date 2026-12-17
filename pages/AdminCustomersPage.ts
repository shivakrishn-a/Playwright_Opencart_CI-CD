import { Page, Locator } from '@playwright/test';
import { AdminCustomerEditPage } from './AdminCustomerEditPage';

export class AdminCustomersPage {
    private readonly page: Page;

    // Locators
    private readonly headingCustomers: Locator;
    private readonly txtEmailFilter: Locator;
    private readonly btnFilter: Locator;
    private readonly customerRows: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators
        this.headingCustomers = page.getByRole('heading', { name: 'Customers', level: 1 });
        this.txtEmailFilter = page.locator('#input-email');
        this.btnFilter = page.locator('#button-filter');
        this.customerRows = page.locator('#form-customer table tbody tr');
    }

    /**
     * Verifies the Customers page is displayed
     * @returns Promise<boolean> - true if the Customers heading is visible
     */
    async isCustomersPageExists(): Promise<boolean> {
        try {
            return await this.headingCustomers.isVisible();
        } catch (error) {
            console.log(`Error checking Customers page: ${error}`);
            return false;
        }
    }

    /**
     * Filters the customer list by email address
     * @param email - Customer email address
     */
    async filterByEmail(email: string): Promise<void> {
        await this.txtEmailFilter.fill(email);
        await this.btnFilter.click();
    }

    /**
     * Returns the customer table row that matches the email
     * @param email - Customer email address
     */
    getCustomerRow(email: string): Locator {
        return this.customerRows.filter({ hasText: email }).first();
    }

    /**
     * Opens the customer details page for the given email
     * @param email - Customer email address
     * @returns Promise<AdminCustomerEditPage> - Instance of the customer details page
     */
    async openCustomerDetails(email: string): Promise<AdminCustomerEditPage> {
        const row = this.getCustomerRow(email);
        await row.locator('a[href*="route=customer/customer/edit"]').first().click();
        return new AdminCustomerEditPage(this.page);
    }
}
