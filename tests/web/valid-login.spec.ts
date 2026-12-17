/**
 * Test Case: Valid Login Flow
 *
 * Tags: @master @sanity @web
 *
 * Steps:
 * 1. Open the application.
 * 2. Navigate to My Account → Login.
 * 3. Verify that the login page is displayed.
 * 4. Enter valid customer credentials from the project's configured test data.
 * 5. Submit the login form.
 * 6. Verify successful authentication.
 * 7. Verify that the user is redirected to the My Account section.
 * 8. Verify that the account dashboard or appropriate authenticated account navigation is visible.
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Valid login flow @master @sanity @web', async ({ homePage, loginPage, myAccountPage }) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Open the application', async () => {
        // Already navigated to home via fixture
    });

    await test.step('2) Navigate to My Account → Login', async () => {
        await homePage.navigateToLogin();
    });

    await test.step('3) Verify that the login page is displayed', async () => {
        await expect(loginPage.isLoginPageExists()).resolves.toBeTruthy();
    });

    await test.step('4) Enter valid customer credentials', async () => {
        await loginPage.login(email, password);
    });

    await test.step('5) Submit the login form', async () => {
        // Login button clicked inside loginPage.login()
    });

    await test.step('6) Verify successful authentication', async () => {
        await expect(myAccountPage.isMyAccountPageExists()).resolves.toBeTruthy();
    });

    await test.step('7) Verify that the user is redirected to the My Account section', async () => {
        await expect(myAccountPage.isMyAccountPageExists()).resolves.toBeTruthy();
    });

    await test.step('8) Verify that the account dashboard is visible', async () => {
        await expect(myAccountPage.isMyAccountPageExists()).resolves.toBeTruthy();
    });

    console.log('✅ ✔️ Valid login test completed successfully!');
});