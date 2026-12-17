/**
 * Test Case: Invalid Login Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1. Open the application.
 * 2. Navigate to My Account → Login.
 * 3. Enter an invalid email and/or password.
 * 4. Submit the form.
 * 5. Verify that authentication fails.
 * 6. Verify the appropriate warning/error message.
 * 7. Verify that the customer is not authenticated.
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('Invalid login flow @master @regression @web', async ({ homePage, loginPage, page }) => {
    const invalidEmail = 'invalid@example.com';
    const invalidPassword = 'wrongpassword';

    await test.step('1) Open the application', async () => {
        // Already navigated to home via fixture
    });

    await test.step('2) Navigate to My Account → Login', async () => {
        await homePage.navigateToLogin();
    });

    await test.step('3) Enter an invalid email and/or password', async () => {
        await loginPage.login(invalidEmail, invalidPassword);
    });

    await test.step('4) Submit the login form', async () => {
        // Login button clicked inside loginPage.login()
    });

    await test.step('5) Verify that authentication fails', async () => {
        // Should remain on login page
        await expect(page.getByRole('textbox', { name: 'E-Mail Address' })).toBeVisible();
    });

    await test.step('6) Verify the appropriate warning/error message', async () => {
        await expect(page.getByText('Warning: No match for E-Mail Address and/or Password.')).toBeVisible();
    });

    await test.step('7) Verify that the customer is not authenticated', async () => {
        await expect(loginPage.isLoginPageExists()).resolves.toBeTruthy();
    });

    console.log('✅ ✔️ Invalid login test completed successfully!');
});