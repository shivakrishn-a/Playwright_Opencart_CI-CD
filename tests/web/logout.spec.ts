/**
 * Test Case: Logout Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1. Open the application.
 * 2. Log in using valid customer credentials.
 * 3. Verify that authentication succeeds.
 * 4. Navigate to the account logout option.
 * 5. Click Logout.
 * 6. Verify that the logout confirmation page is displayed.
 * 7. Click Continue.
 * 8. Verify the expected redirect, such as the homepage.
 * 9. Verify that authenticated account options are no longer available.
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Logout flow @master @sanity @regression @web', async ({ homePage, loginPage, myAccountPage, page }) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Open the application', async () => {
        // Already navigated to home via fixture
    });

    await test.step('2) Log in using valid customer credentials', async () => {
        await homePage.navigateToLogin();
        await loginPage.login(email, password);
    });

    await test.step('3) Verify that authentication succeeds', async () => {
        await expect(myAccountPage.isMyAccountPageExists()).resolves.toBeTruthy();
    });

    await test.step('4) Navigate to the account logout option', async () => {
        await myAccountPage.clickLogout();
    });

    await test.step('5) Click Logout', async () => {
        // Already clicked inside myAccountPage.clickLogout()
    });

    await test.step('6) Verify that the logout confirmation page is displayed', async () => {
        await expect(page.getByRole('heading', { name: 'Account Logout' })).toBeVisible();
    });

    await test.step('7) Click Continue', async () => {
        await page.getByRole('link', { name: 'Continue' }).click();
    });

    await test.step('8) Verify the expected redirect to the homepage', async () => {
        await expect(page).toHaveURL(/.*\/opencart\/upload\//);
    });

    await test.step('9) Verify that authenticated account options are no longer available', async () => {
        // After logout, the My Account dropdown should offer Login again
        await homePage.clickMyAccount();
        await expect(homePage.lnkLogin).toBeVisible();
    });

    console.log('✅ ✔️ Logout test completed successfully!');
});