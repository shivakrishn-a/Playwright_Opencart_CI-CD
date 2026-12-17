import { Page, Locator } from '@playwright/test';
import { AdminCustomersPage } from './AdminCustomersPage';

export class AdminLoginPage {
    private readonly page: Page;

    // Locators
    private readonly txtUsername: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;
    private readonly lnkCustomers: Locator;
    private readonly lnkLogout: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators
        this.txtUsername = page.locator('#input-username');
        this.txtPassword = page.locator('#input-password');
        this.btnLogin = page.getByRole('button', { name: 'Login' });
        this.lnkCustomers = page.locator('a[href*="route=customer/customer&"]').first();
        this.lnkLogout = page.locator('a[href*="route=common/logout"]');
    }

    /**
     * Opens the OpenCart Admin login page
     */
    async open(): Promise<void> {
        const appUrl = process.env.WEB_APP_URL || 'http://localhost/opencart/upload/';
        await this.page.goto(`${appUrl}admin/index.php`);
    }

    /**
     * Enters the administrator username
     * @param username - Admin username
     */
    async setUsername(username: string): Promise<void> {
        await this.txtUsername.fill(username);
    }

    /**
     * Enters the administrator password
     * @param password - Admin password
     */
    async setPassword(password: string): Promise<void> {
        await this.txtPassword.fill(password);
    }

    /**
     * Submits the admin login form
     */
    async clickLogin(): Promise<void> {
        await this.btnLogin.click();
    }

    /**
     * Logs in to the admin portal
     * @param username - Admin username
     * @param password - Admin password
     */
    async login(username: string, password: string): Promise<void> {
        await this.setUsername(username);
        await this.setPassword(password);
        await this.clickLogin();
    }

    /**
     * Navigates to the Customers section in the admin portal
     * @returns Promise<AdminCustomersPage> - Instance of the customers page
     */
    async navigateToCustomers(): Promise<AdminCustomersPage> {
        const customersUrl = await this.lnkCustomers.getAttribute('href');
        await this.page.goto(customersUrl || '');
        return new AdminCustomersPage(this.page);
    }

    /**
     * Verifies the admin dashboard is displayed
     * @returns Promise<boolean> - true if the customers menu link is visible
     */
    async isAdminLoggedIn(): Promise<boolean> {
        try {
            return await this.lnkLogout.isVisible();
        } catch (error) {
            console.log(`Error checking admin dashboard: ${error}`);
            return false;
        }
    }
}
