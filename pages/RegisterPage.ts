import { Page, Locator } from '@playwright/test';

export class RegisterPage {
    private readonly page: Page;

    // Locators
    private readonly txtFirstname: Locator;
    private readonly txtLastname: Locator;
    private readonly txtEmail: Locator;
    private readonly txtTelephone: Locator;
    private readonly txtPassword: Locator;
    private readonly txtPasswordConfirm: Locator;
    private readonly radNewsletterYes: Locator;
    private readonly radNewsletterNo: Locator;
    private readonly chkPrivacyPolicy: Locator;
    private readonly btnContinue: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors / role-based
        this.txtFirstname = page.getByPlaceholder('First Name');
        this.txtLastname = page.getByPlaceholder('Last Name');
        this.txtEmail = page.getByPlaceholder('E-Mail');
        this.txtTelephone = page.getByPlaceholder('Telephone');
        this.txtPassword = page.locator('input[name="password"]');
        this.txtPasswordConfirm = page.locator('input[name="confirm"]');
        this.radNewsletterYes = page.getByRole('radio', { name: 'Yes' });
        this.radNewsletterNo = page.getByRole('radio', { name: 'No' });
        this.chkPrivacyPolicy = page.locator('input[name="agree"]');
        this.btnContinue = page.getByRole('button', { name: 'Continue' });
    }

    /**
     * Fills the customer's first name
     * @param firstname - First name to enter
     */
    async setFirstName(firstname: string): Promise<void> {
        await this.txtFirstname.fill(firstname);
    }

    /**
     * Fills the customer's last name
     * @param lastname - Last name to enter
     */
    async setLastName(lastname: string): Promise<void> {
        await this.txtLastname.fill(lastname);
    }

    /**
     * Fills the customer's email
     * @param email - Email to enter
     */
    async setEmail(email: string): Promise<void> {
        await this.txtEmail.fill(email);
    }

    /**
     * Fills the customer's telephone
     * @param telephone - Telephone to enter
     */
    async setTelephone(telephone: string): Promise<void> {
        await this.txtTelephone.fill(telephone);
    }

    /**
     * Fills the password and confirmation fields
     * @param password - Password to set
     */
    async setPassword(password: string): Promise<void> {
        await this.txtPassword.fill(password);
        await this.txtPasswordConfirm.fill(password);
    }

    /**
     * Selects newsletter subscription
     * @param subscribe - true to subscribe, false to not subscribe
     */
    async setNewsletter(subscribe: boolean): Promise<void> {
        if (subscribe) {
            await this.radNewsletterYes.click();
        } else {
            await this.radNewsletterNo.click();
        }
    }

    /**
     * Accepts the privacy policy
     */
    async acceptPrivacyPolicy(): Promise<void> {
        await this.chkPrivacyPolicy.click();
    }

    /**
     * Submits the registration form
     */
    async clickContinue(): Promise<void> {
        await this.btnContinue.click();
    }

    /**
     * Registers a new customer with the provided details
     * @param firstname - First name
     * @param lastname - Last name
     * @param email - Email address
     * @param telephone - Telephone number
     * @param password - Password to set
     * @param subscribe - whether to subscribe to newsletter
     */
    async registerCustomer(
        firstname: string,
        lastname: string,
        email: string,
        telephone: string,
        password: string,
        subscribe: boolean = false
    ): Promise<void> {
        await this.setFirstName(firstname);
        await this.setLastName(lastname);
        await this.setEmail(email);
        await this.setTelephone(telephone);
        await this.setPassword(password);
        await this.setNewsletter(subscribe);
        await this.acceptPrivacyPolicy();
        await this.clickContinue();
    }

    /**
     * Verifies that the registration was successful
     * @returns Promise<boolean> - true if registration success message is displayed
     */
    async isRegistrationSuccess(): Promise<boolean> {
        try {
            // Check for "Your Account Has Been Created!" message
            return await this.page.getByText('Your Account Has Been Created!').isVisible();
        } catch {
            return false;
        }
    }
}