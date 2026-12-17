import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('Carts API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const CART_ID = Number(process.env.CART_ID ?? 1);
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);
    const START_DATE = process.env.START_DATE || '2019-01-01';
    const END_DATE = process.env.END_DATE || '2020-12-31';

    // ---------------------------------------------------------
    // GET - All Carts
    // ---------------------------------------------------------

    test('GET - All carts @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);

        expect(response.status(), 'Expected 200 for GET all carts').toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Carts response must be an array').toBeTruthy();
        expect(responseBody.length, 'Carts array must not be empty').toBeGreaterThan(0);
    });

    // ---------------------------------------------------------
    // GET - Cart by ID
    // ---------------------------------------------------------

    test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID))}`;

        const response = await request.get(url);

        expect(response.status(), `Expected 200 for cart ID ${CART_ID}`).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.id, 'Returned cart ID must match requested ID').toBe(CART_ID);
        expect(Array.isArray(responseBody.products), 'Cart products must be an array').toBeTruthy();
    });

    // ---------------------------------------------------------
    // GET - Carts by Date Range
    // ---------------------------------------------------------

    test('GET - Carts by date range @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_CARTS_BY_DATE_RANGE
            .replace('{startdate}', START_DATE)
            .replace('{enddate}', END_DATE)}`;

        const response = await request.get(url);

        expect(response.status(), 'Expected 200 for carts by date range').toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Carts by date range response must be an array').toBeTruthy();

        const start = new Date(START_DATE);
        const end = new Date(`${END_DATE}T23:59:59.999Z`);

        responseBody.forEach((cart: any) => {
            const cartDate = new Date(cart.date);
            expect(cartDate.getTime(), `Cart ${cart.id} date must be on/after ${START_DATE}`).toBeGreaterThanOrEqual(start.getTime());
            expect(cartDate.getTime(), `Cart ${cart.id} date must be on/before ${END_DATE}`).toBeLessThanOrEqual(end.getTime());
        });
    });

    // ---------------------------------------------------------
    // GET - User Cart
    // ---------------------------------------------------------

    test('GET - Carts for a user @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_USER_CART.replace('{userId}', String(USER_ID))}`;

        const response = await request.get(url);

        expect(response.status(), `Expected 200 for carts of user ${USER_ID}`).toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'User carts response must be an array').toBeTruthy();

        responseBody.forEach((cart: any) => {
            expect(cart.userId, `Cart ${cart.id} must belong to user ${USER_ID}`).toBe(USER_ID);
        });
    });

    // ---------------------------------------------------------
    // GET - Carts with Limit
    // ---------------------------------------------------------

    test('GET - Carts with limit @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT))}`;

        const response = await request.get(url);

        expect(response.status(), 'Expected 200 for carts with limit').toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Limited carts response must be an array').toBeTruthy();
        expect(responseBody.length, `Expected exactly ${LIMIT} carts`).toBe(LIMIT);
    });

    // ---------------------------------------------------------
    // GET - Sort Carts Ascending / Descending
    // ---------------------------------------------------------

    test('GET - Carts sorted ascending @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_CARTS_SORTED.replace('{order}', 'asc')}`;

        const response = await request.get(url);

        expect(response.status(), 'Expected 200 for carts sorted ascending').toBe(200);

        const responseBody = await response.json();
        const ids = responseBody.map((cart: any) => cart.id);

        expect(ids.length, 'Sorted carts must not be empty').toBeGreaterThan(0);

        const sortedAsc = [...ids].sort((a, b) => a - b);
        expect(ids, 'Cart IDs must be in ascending order').toEqual(sortedAsc);
    });

    test('GET - Carts sorted descending @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_CARTS_SORTED.replace('{order}', 'desc')}`;

        const response = await request.get(url);

        expect(response.status(), 'Expected 200 for carts sorted descending').toBe(200);

        const responseBody = await response.json();
        const ids = responseBody.map((cart: any) => cart.id);

        expect(ids.length, 'Sorted carts must not be empty').toBeGreaterThan(0);

        const sortedDesc = [...ids].sort((a, b) => b - a);
        expect(ids, 'Cart IDs must be in descending order').toEqual(sortedDesc);
    });

    // ---------------------------------------------------------
    // POST - Create Cart
    // ---------------------------------------------------------

    test('POST - Create cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateCartPayload(USER_ID);

        const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
            data: payload
        });

        expect(response.status(), 'Expected 201 for cart creation').toBe(201);

        const responseBody = await response.json();

        expect(responseBody.id, 'Created cart must have an id').toBeTruthy();
        expect(responseBody.userId, 'Created cart userId must match payload').toBe(payload.userId);
        expect(responseBody.products, 'Created cart products must match payload').toEqual(payload.products);

        // Cleanup
        const deleteResponse = await request.delete(
            `${BASE_URL}${Routes.DELETE_CART.replace('{id}', String(responseBody.id))}`
        );
        expect(deleteResponse.status(), 'Cleanup delete should return 200').toBe(200);
    });

    // ---------------------------------------------------------
    // PUT - Update Cart
    // ---------------------------------------------------------

    test('PUT - Update cart quantity @master @regression @api', async ({ request }) => {
        const getResponse = await request.get(
            `${BASE_URL}${Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID))}`
        );
        expect(getResponse.status(), 'Expected 200 when fetching cart before update').toBe(200);

        const existingCart = await getResponse.json();
        const firstProduct = existingCart.products[0];

        expect(firstProduct, 'Cart must contain at least one product to update').toBeTruthy();

        const newQuantity = firstProduct.quantity + 2;
        const updatePayload = {
            userId: existingCart.userId,
            date: existingCart.date,
            products: [
                {
                    productId: firstProduct.productId,
                    quantity: newQuantity
                }
            ]
        };

        const updateResponse = await request.put(
            `${BASE_URL}${Routes.UPDATE_CART.replace('{id}', String(CART_ID))}`,
            { data: updatePayload }
        );

        expect(updateResponse.status(), 'Expected 200 for cart update').toBe(200);

        const updatedCart = await updateResponse.json();

        expect(updatedCart.id, 'Updated cart ID must match requested ID').toBe(CART_ID);
        expect(updatedCart.products[0].productId, 'Updated product ID must match').toBe(firstProduct.productId);
        expect(updatedCart.products[0].quantity, 'Updated product quantity must be reflected').toBe(newQuantity);
    });

    // ---------------------------------------------------------
    // DELETE - Delete Cart
    // ---------------------------------------------------------

    test('DELETE - Delete cart @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.DELETE_CART.replace('{id}', String(CART_ID))}`;

        const response = await request.delete(url);

        expect(response.status(), 'Expected 200 for cart deletion').toBe(200);

        const responseBody = await response.json();

        expect(responseBody, 'Delete response body must be returned').toBeTruthy();
        expect(responseBody.id, 'Deleted cart body ID must match requested ID').toBe(CART_ID);
    });
});
