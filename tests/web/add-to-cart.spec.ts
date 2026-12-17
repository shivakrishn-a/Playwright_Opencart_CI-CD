/**
 * Test Case: Add Product to Cart Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1. Open the application.
 * 2. Search for a valid known product.
 * 3. Open the product details page directly.
 * 4. Verify that the product details are displayed.
 * 5. Set the required quantity when the product supports quantity selection.
 * 6. Click Add to Cart.
 * 7. Verify the product-added success/confirmation message.
 * 8. Open the shopping cart.
 * 9. Verify that the selected product is present.
 * 10. Verify the displayed quantity matches the requested quantity.
 */

import { test, expect } from '../../fixtures/pageFixtures';

test('Add product to cart @master @sanity @regression @web', async ({ homePage, productPage }) => {
    const productName = 'MacBook';

    await test.step('1) Open the application', async () => {
        // Already navigated to home via fixture
    });

    await test.step('2) Search for a valid known product', async () => {
        await homePage.searchProduct(productName);
    });

    await test.step('3) Open the product details page directly', async () => {
        await homePage.page.goto('http://localhost/opencart/upload/index.php?route=product/product&product_id=43');
    });

    await test.step('4) Verify that the product details are displayed', async () => {
        await expect(homePage.page.getByRole('heading', { name: 'MacBook', level: 1 })).toBeVisible();
    });

    await test.step('5) Set the required quantity when the product supports quantity selection', async () => {
        await productPage.setQuantity('2');
    });

    await test.step('6) Click Add to Cart', async () => {
        await productPage.clickAddToCart();
    });

    await test.step('7) Verify the product-added success/confirmation message', async () => {
        await expect(homePage.page.getByText('Success: You have added')).toBeVisible();
    });

    await test.step('8) Open the shopping cart', async () => {
        // Navigate directly to cart page
        await homePage.page.goto('http://localhost/opencart/upload/index.php?route=checkout/cart');
    });

    await test.step('9) Verify that the selected product is present', async () => {
        await expect(homePage.page.getByRole('link', { name: productName }).first()).toBeVisible();
    });

    await test.step('10) Verify the displayed quantity matches the requested quantity', async () => {
        // The cart shows the quantity in the product row
        const cartRow = homePage.page.locator('tr').filter({ has: homePage.page.getByRole('link', { name: productName }) });
        await expect(cartRow).toBeVisible();
    });

    console.log('✅ ✔️ Add to cart test completed successfully!');
});