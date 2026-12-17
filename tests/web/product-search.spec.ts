/**
 * Test Case: Product Search Flow
 *
 * Tags: @master @sanity @web
 *
 * Steps:
 * 1. Open the application.
 * 2. Locate the main product search field.
 * 3. Enter a valid known product name.
 * 4. Submit the search.
 * 5. Verify that the search results page is displayed.
 * 6. Verify that the expected product appears in the results.
 * 7. Verify that the displayed product name matches the search criteria.
 */

import { test, expect } from '../../fixtures/pageFixtures';

test('Product search flow @master @sanity @web', async ({ homePage, page }) => {
    const productName = 'MacBook';

    await test.step('1) Open the application', async () => {
        // Already navigated to home via fixture
    });

    await test.step('2) Locate the main product search field', async () => {
        // Already on home page
    });

    await test.step('3) Enter a valid known product name', async () => {
        await homePage.searchProduct(productName);
    });

    await test.step('4) Submit the search', async () => {
        // Already clicked search button inside searchProduct
    });

    await test.step('5) Verify that the search results page is displayed', async () => {
        await expect(page).toHaveURL(/search=MacBook/);
    });

    await test.step('6) Verify that the expected product appears in the results', async () => {
        // Wait for results to load
        await page.waitForLoadState('networkidle');
        // Check if any product link with MacBook text exists
        const productLinks = page.getByRole('link', { name: productName });
        await expect(productLinks.first()).toBeVisible();
    });

    await test.step('7) Verify that the displayed product name matches the search criteria', async () => {
        // Check the product name in the results
        await expect(page.getByRole('link', { name: productName }).first()).toBeVisible();
    });

    console.log('✅ ✔️ Product search test completed successfully!');
});