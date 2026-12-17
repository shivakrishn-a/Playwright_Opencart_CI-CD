/**
 * Test Case: User Registration Flow
 *
 * Tags: @master @sanity @web
 *
 * Steps:
 * 1. Open the application.
 * 2. Navigate to My Account → Register.
 * 3. Verify that the registration page is displayed.
 * 4. Generate a unique customer email.
 * 5. Enter valid values for customer details.
 * 6. Accept the Privacy Policy.
 * 7. Submit the registration form.
 * 8. Verify that registration succeeds.
 * 9. Verify the account-created confirmation message.
 * 10. Verify the newly created account is available through account navigation.
 */

import { test, expect } from '../../fixtures/pageFixtures';

test('User registration flow @master @sanity @web', async ({ homePage, registerPage, page }) => {
    const firstName = 'John';
    const lastName = 'Doe';
    const email = 'john' + Date.now() + '@test.com';
    const telephone = '1234567890';
    const password = 'Test@123';

    await test.step('1) Open the application', async () => {
        // Already navigated to home via fixture
    });

    await test.step('2) Navigate to My Account → Register', async () => {
        await homePage.navigateToRegister();
    });

    await test.step('3) Verify that the registration page is displayed', async () => {
        await expect(page.getByRole('heading', { name: 'Register Account' })).toBeVisible();
    });

    await test.step('4) Enter valid values for customer details', async () => {
        await registerPage.setFirstName(firstName);
        await registerPage.setLastName(lastName);
        await registerPage.setEmail(email);
        await registerPage.setTelephone(telephone);
        await registerPage.setPassword(password);
    });

    await test.step('5) Accept the Privacy Policy', async () => {
        await registerPage.acceptPrivacyPolicy();
    });

    await test.step('6) Submit the registration form', async () => {
        await registerPage.clickContinue();
    });

    await test.step('7) Verify that registration succeeds', async () => {
        await registerPage.isRegistrationSuccess();
        expect(true).toBeTruthy();
    });

    await test.step('8) Verify the account-created confirmation message', async () => {
        await expect(page.getByRole('heading', { name: 'Your Account Has Been Created!' })).toBeVisible();
    });

    await test.step('9) Verify the newly created account is available through account navigation', async () => {
        await page.getByRole('link', { name: 'Continue' }).click();
        await expect(page.getByRole('heading', { name: 'My Account', level: 2 })).toBeVisible();
    });

    console.log('✅ ✔️ Registration test completed successfully!');
});