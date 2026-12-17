/**
 * Test Case: Login Flow (Data Driven using External File)
 *
 * Tags: @master @datadriven @web
 *
 * Steps:
 * For each data row:
 * 1. Open the OpenCart login page.
 * 2. Enter the email and password.
 * 3. If a value is blank/whitespace, leave that field empty.
 * 4. Submit the login form.
 * 5. Validate the result based on expected.
 */

import * as path from 'path';
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';

const loginData = DataProvider.readJson(path.join(__dirname, '../../testdata/opencart_logindata.json'));

test.describe('Login Data Driven Tests', () => {
    for (let index = 0; index < loginData.length; index++) {
        const data = loginData[index];
        test(`[${index}] ${data.testName} @master @datadriven @web`, async ({ homePage, loginPage, page }) => {
            const email = (data.email || '').trim();
            const password = (data.password || '').trim();
            const expected = data.expected;

            await test.step('1) Open the OpenCart login page', async () => {
                await page.goto(process.env.WEB_APP_URL || 'http://localhost/opencart/upload/');
                await homePage.navigateToLogin();
            });

            await test.step('2) Enter the email and password', async () => {
                if (email) {
                    await loginPage.setEmail(email);
                }
                if (password) {
                    await loginPage.setPassword(password);
                }
            });

            await test.step('3) If a value is blank/whitespace, leave that field empty', async () => {
                // Already handled above
            });

            await test.step('4) Submit the login form', async () => {
                await loginPage.clickLogin();
            });

            await test.step('5) Validate the result based on expected', async () => {
                if (expected === 'success') {
                    await expect(page.getByRole('heading', { name: 'My Account' })).toBeVisible();
                } else {
                    await expect(page.getByText('Warning: No match for E-Mail Address and/or Password.')).toBeVisible();
                }
            });

            console.log('✅ ✔️ Data-driven login test completed successfully!');
        });
    }
});