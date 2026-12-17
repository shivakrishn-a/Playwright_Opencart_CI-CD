/**
 * Test Case: Customer Registration validated in Frontend, Admin Portal, and MySQL
 *
 * Tags: @master @end-to-end @db @web
 *
 * Steps:
 * 1) Register a new customer through the frontend
 * 2) Verify the customer in the OpenCart Admin Portal
 * 3) Verify the customer in the oc_customer table in MySQL
 */

import { test, expect } from '../../fixtures/pageFixtures';
import dotenv from 'dotenv';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { executeQuery } from '../../utils/dbClient';
import { AdminCustomersPage } from '../../pages/AdminCustomersPage';

dotenv.config();

test('Customer registration end-to-end across frontend, admin, and MySQL @master @end-to-end @db @web', async ({
    homePage,
    registerPage,
    adminLoginPage,
    page,
}) => {
    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const email = `auto.${Date.now()}.${RandomDataUtil.getEmail()}`;
    const telephone = RandomDataUtil.getPhoneNumber();
    const password = 'Test@123';
    const expectedStatusText = 'Enabled';
    const expectedDbStatus = 1;

    const adminUsername = process.env.ADMIN_USERNAME || '';
    const adminPassword = process.env.ADMIN_PASSWORD || '';

    let adminCustomersPage: AdminCustomersPage;

    // ---------------------------------------------------------
    // Step 1: Register a Customer Through the Frontend
    // ---------------------------------------------------------

    await test.step('1) Open the application', async () => {
        // Home page is already opened by the homePage fixture
    });

    await test.step('2) Navigate to My Account → Register', async () => {
        await homePage.navigateToRegister();
    });

    await test.step('3) Verify that the registration page is displayed', async () => {
        await expect(page.getByRole('heading', { name: 'Register Account' })).toBeVisible();
    });

    await test.step('4) Fill all mandatory registration fields and accept the Privacy Policy', async () => {
        await registerPage.setFirstName(firstName);
        await registerPage.setLastName(lastName);
        await registerPage.setEmail(email);
        await registerPage.setTelephone(telephone);
        await registerPage.setPassword(password);
        await registerPage.acceptPrivacyPolicy();
    });

    await test.step('5) Submit the registration form', async () => {
        await registerPage.clickContinue();
    });

    await test.step('6) Verify that registration succeeds with the account-created confirmation', async () => {
        const isSuccess = await registerPage.isRegistrationSuccess();
        expect(isSuccess, 'Registration success message must be shown').toBeTruthy();
        await expect(
            page.getByRole('heading', { name: 'Your Account Has Been Created!' }),
            'Account-created heading must be visible'
        ).toBeVisible();
    });

    // ---------------------------------------------------------
    // Step 2: Verify the Customer in the Admin Portal
    // ---------------------------------------------------------

    await test.step('7) Open the OpenCart Admin Portal and log in', async () => {
        expect(adminUsername, 'ADMIN_USERNAME must be configured in .env').toBeTruthy();
        expect(adminPassword, 'ADMIN_PASSWORD must be configured in .env').toBeTruthy();

        await adminLoginPage.open();
        await adminLoginPage.login(adminUsername, adminPassword);

        const isLoggedIn = await adminLoginPage.isAdminLoggedIn();
        expect(isLoggedIn, 'Admin login must succeed').toBeTruthy();
    });

    await test.step('8) Navigate to Customers and search using the unique email address', async () => {
        adminCustomersPage = await adminLoginPage.navigateToCustomers();

        expect(
            await adminCustomersPage.isCustomersPageExists(),
            'Customers page must be displayed'
        ).toBeTruthy();

        await adminCustomersPage.filterByEmail(email);

        const customerRow = adminCustomersPage.getCustomerRow(email);
        await expect(customerRow, `Customer row for ${email} must exist`).toBeVisible();

        const rowText = (await customerRow.innerText()).replace(/\s+/g, ' ');
        expect(rowText, 'Customer row must show generated first name').toContain(firstName);
        expect(rowText, 'Customer row must show generated last name').toContain(lastName);
        expect(rowText, 'Customer row must show generated email').toContain(email);
        expect(rowText, 'Customer row must show Enabled status').toContain(expectedStatusText);
    });

    await test.step('9) Open the customer record and verify the customer details', async () => {
        const editPage = await adminCustomersPage.openCustomerDetails(email);

        expect(
            await editPage.isCustomerDetailsPageExists(),
            'Customer details page must be displayed'
        ).toBeTruthy();

        expect(await editPage.getFirstname(), 'Admin first name must match generated value').toBe(firstName);
        expect(await editPage.getLastname(), 'Admin last name must match generated value').toBe(lastName);
        expect(await editPage.getEmail(), 'Admin email must match generated value').toBe(email);
        expect(await editPage.getStatusText(), 'Admin customer status must be Enabled').toBe(expectedStatusText);
    });

    // ---------------------------------------------------------
    // Step 3: Verify the Customer in MySQL
    // ---------------------------------------------------------

    await test.step('10) Query oc_customer by the unique email and validate the record', async () => {
        const sql = 'SELECT customer_id, firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?';
        const rows = await executeQuery(sql, [email]) as any[];

        expect(rows.length, `Exactly one oc_customer row must exist for ${email}`).toBe(1);

        const customer = rows[0];

        expect(customer.firstname, 'DB firstname must match generated value').toBe(firstName);
        expect(customer.lastname, 'DB lastname must match generated value').toBe(lastName);
        expect(customer.email, 'DB email must match generated value').toBe(email);
        expect(Number(customer.status), 'DB status must be enabled (1)').toBe(expectedDbStatus);
        expect(customer.date_added, 'DB date_added must exist').toBeTruthy();
    });

    console.log('✅ ✔️ Customer registration validated in frontend, admin portal, and MySQL successfully!');
});
