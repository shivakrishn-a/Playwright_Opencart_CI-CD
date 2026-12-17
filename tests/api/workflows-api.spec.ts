import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('End-to-End API Workflows', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);

    // ---------------------------------------------------------
    // WORKFLOW - Product CRUD
    // ---------------------------------------------------------

    test('WORKFLOW - Product create, update, delete @master @end-to-end @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateProductPayload();
        let productId = 0;

        await test.step('1) Create product and capture generated ID', async () => {
            const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
                data: createPayload
            });

            expect(createResponse.status(), 'Expected 201 for product creation').toBe(201);

            const createdProduct = await createResponse.json();
            productId = createdProduct.id;

            expect(productId, 'Create response must return a product ID').toBeTruthy();
        });

        await test.step('2) Update the same product using the captured ID', async () => {
            const updatePayload = RandomDataUtil.generateUpdatedProductPayload();

            const updateResponse = await request.put(
                `${BASE_URL}${Routes.UPDATE_PRODUCT.replace('{id}', String(productId))}`,
                { data: updatePayload }
            );

            expect(updateResponse.status(), 'Expected 200 for product update').toBe(200);

            const updatedProduct = await updateResponse.json();

            expect(updatedProduct.id, 'Updated product ID must match created ID').toBe(productId);
            expect(updatedProduct.title, 'Updated title must match payload').toBe(updatePayload.title);
            expect(updatedProduct.price, 'Updated price must match payload').toBe(updatePayload.price);
        });

        await test.step('3) Delete the same product using the captured ID', async () => {
            const deleteResponse = await request.delete(
                `${BASE_URL}${Routes.DELETE_PRODUCT.replace('{id}', String(productId))}`
            );

            expect(deleteResponse.status(), 'Expected 200 for product deletion').toBe(200);
        });
    });

    // ---------------------------------------------------------
    // WORKFLOW - User CRUD
    // ---------------------------------------------------------

    test('WORKFLOW - User create, update, delete @master @end-to-end @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateUserPayload();
        let userId = 0;

        await test.step('1) Create user and capture generated ID', async () => {
            const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
                data: createPayload
            });

            expect(createResponse.status(), 'Expected 201 for user creation').toBe(201);

            const createdUser = await createResponse.json();
            userId = createdUser.id;

            expect(userId, 'Create response must return a user ID').toBeTruthy();
        });

        await test.step('2) Update the same user using the captured ID', async () => {
            const updatePayload = RandomDataUtil.generateUserUpdatePayload();

            const updateResponse = await request.put(
                `${BASE_URL}${Routes.UPDATE_USER.replace('{id}', String(userId))}`,
                { data: updatePayload }
            );

            expect(updateResponse.status(), 'Expected 200 for user update').toBe(200);

            const updatedUser = await updateResponse.json();

            expect(updatedUser.username, 'Updated username must match payload').toBe(updatePayload.username);
            expect(updatedUser.email, 'Updated email must match payload').toBe(updatePayload.email);
            expect(updatedUser.name.firstname, 'Updated firstname must match payload').toBe(updatePayload.name.firstname);
        });

        await test.step('3) Delete the same user using the captured ID', async () => {
            const deleteResponse = await request.delete(
                `${BASE_URL}${Routes.DELETE_USER.replace('{id}', String(userId))}`
            );

            expect(deleteResponse.status(), 'Expected 200 for user deletion').toBe(200);
        });
    });

    // ---------------------------------------------------------
    // WORKFLOW - Cart CRUD
    // ---------------------------------------------------------

    test('WORKFLOW - Cart create, update, delete @master @end-to-end @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateCartPayload(USER_ID);
        let cartId = 0;

        await test.step('1) Create cart and capture generated ID', async () => {
            const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
                data: createPayload
            });

            expect(createResponse.status(), 'Expected 201 for cart creation').toBe(201);

            const createdCart = await createResponse.json();
            cartId = createdCart.id;

            expect(cartId, 'Create response must return a cart ID').toBeTruthy();
            expect(createdCart.userId, 'Created cart userId must match payload').toBe(createPayload.userId);
            expect(createdCart.products, 'Created cart products must match payload').toEqual(createPayload.products);
        });

        await test.step('2) Update the same cart with a new product quantity', async () => {
            const updatePayload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);

            const updateResponse = await request.put(
                `${BASE_URL}${Routes.UPDATE_CART.replace('{id}', String(cartId))}`,
                { data: updatePayload }
            );

            expect(updateResponse.status(), 'Expected 200 for cart update').toBe(200);

            const updatedCart = await updateResponse.json();

            expect(updatedCart.id, 'Updated cart ID must match created ID').toBe(cartId);
            expect(updatedCart.products, 'Updated cart products must match payload').toEqual(updatePayload.products);
        });

        await test.step('3) Delete the same cart using the captured ID', async () => {
            const deleteResponse = await request.delete(
                `${BASE_URL}${Routes.DELETE_CART.replace('{id}', String(cartId))}`
            );

            expect(deleteResponse.status(), 'Expected 200 for cart deletion').toBe(200);
        });
    });
});
