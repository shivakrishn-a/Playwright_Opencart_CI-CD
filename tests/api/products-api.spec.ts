import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('Products API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);
    const CATEGORY = 'electronics';

    // ---------------------------------------------------------
    // GET - All Products
    // ---------------------------------------------------------

    test('GET - All products @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);

        expect(response.status(), 'Expected 200 for GET all products').toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Products response must be an array').toBeTruthy();
        expect(responseBody.length, 'Products array must not be empty').toBeGreaterThan(0);

        responseBody.forEach((product: any) => {
            expect(product.id, 'Product must have an id').toBeTruthy();
            expect(typeof product.title, 'Product title must be a string').toBe('string');
            expect(product.title.length, 'Product title must not be empty').toBeGreaterThan(0);
            expect(typeof product.price, 'Product price must be a number').toBe('number');
            expect(typeof product.category, 'Product category must be a string').toBe('string');
            expect(product.category.length, 'Product category must not be empty').toBeGreaterThan(0);
            expect(typeof product.image, 'Product image must be a string').toBe('string');
            expect(product.image.length, 'Product image must not be empty').toBeGreaterThan(0);
        });
    });

    // ---------------------------------------------------------
    // GET - Product by ID
    // ---------------------------------------------------------

    test('GET - Product by ID @master @sanity @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID))}`;

        const response = await request.get(url);

        expect(response.status(), `Expected 200 for product ID ${PRODUCT_ID}`).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.id, 'Returned product ID must match requested ID').toBe(PRODUCT_ID);
        expect(typeof responseBody.title, 'Product title must be a string').toBe('string');
        expect(responseBody.title.length, 'Product title must not be empty').toBeGreaterThan(0);
        expect(typeof responseBody.price, 'Product price must be a number').toBe('number');
        expect(typeof responseBody.description, 'Product description must be a string').toBe('string');
        expect(typeof responseBody.category, 'Product category must be a string').toBe('string');
        expect(typeof responseBody.image, 'Product image must be a string').toBe('string');
        expect(typeof responseBody.rating, 'Product rating must be an object').toBe('object');
        expect(typeof responseBody.rating.rate, 'Product rating rate must be a number').toBe('number');
        expect(typeof responseBody.rating.count, 'Product rating count must be a number').toBe('number');
    });

    // ---------------------------------------------------------
    // GET - Products with Limit
    // ---------------------------------------------------------

    test('GET - Products with limit @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT))}`;

        const response = await request.get(url);

        expect(response.status(), 'Expected 200 for products with limit').toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Limited products response must be an array').toBeTruthy();
        expect(responseBody.length, `Expected exactly ${LIMIT} products`).toBe(LIMIT);
    });

    // ---------------------------------------------------------
    // GET - Sort Products Ascending / Descending
    // ---------------------------------------------------------

    test('GET - Products sorted ascending @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc')}`;

        const response = await request.get(url);

        expect(response.status(), 'Expected 200 for products sorted ascending').toBe(200);

        const responseBody = await response.json();
        const ids = responseBody.map((product: any) => product.id);

        expect(ids.length, 'Sorted products must not be empty').toBeGreaterThan(0);

        const sortedAsc = [...ids].sort((a, b) => a - b);
        expect(ids, 'Product IDs must be in ascending order').toEqual(sortedAsc);
    });

    test('GET - Products sorted descending @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc')}`;

        const response = await request.get(url);

        expect(response.status(), 'Expected 200 for products sorted descending').toBe(200);

        const responseBody = await response.json();
        const ids = responseBody.map((product: any) => product.id);

        expect(ids.length, 'Sorted products must not be empty').toBeGreaterThan(0);

        const sortedDesc = [...ids].sort((a, b) => b - a);
        expect(ids, 'Product IDs must be in descending order').toEqual(sortedDesc);
    });

    // ---------------------------------------------------------
    // GET - Categories
    // ---------------------------------------------------------

    test('GET - All product categories @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);

        expect(response.status(), 'Expected 200 for all categories').toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Categories response must be an array').toBeTruthy();
        expect(responseBody.length, 'Categories list must not be empty').toBeGreaterThan(0);
        responseBody.forEach((category: any) => {
            expect(typeof category, 'Each category must be a string').toBe('string');
            expect(category.length, 'Category must not be empty').toBeGreaterThan(0);
        });
    });

    test('GET - Products by category @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', CATEGORY)}`;

        const response = await request.get(url);

        expect(response.status(), `Expected 200 for products in category ${CATEGORY}`).toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Category products response must be an array').toBeTruthy();
        expect(responseBody.length, 'Category products must not be empty').toBeGreaterThan(0);

        responseBody.forEach((product: any) => {
            expect(product.category, `Product ${product.id} must belong to category ${CATEGORY}`).toBe(CATEGORY);
        });
    });

    // ---------------------------------------------------------
    // POST - Create Product
    // ---------------------------------------------------------

    test('POST - Create product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateProductPayload();

        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
            data: payload
        });

        expect(response.status(), 'Expected 201 for product creation').toBe(201);

        const responseBody = await response.json();

        expect(responseBody.id, 'Created product must have an id').toBeTruthy();
        expect(responseBody.title, 'Created product title must match payload').toBe(payload.title);
        expect(responseBody.price, 'Created product price must match payload').toBe(payload.price);
        expect(responseBody.description, 'Created product description must match payload').toBe(payload.description);
        expect(responseBody.category, 'Created product category must match payload').toBe(payload.category);
        expect(responseBody.image, 'Created product image must match payload').toBe(payload.image);

        // Cleanup
        const deleteResponse = await request.delete(
            `${BASE_URL}${Routes.DELETE_PRODUCT.replace('{id}', String(responseBody.id))}`
        );
        expect(deleteResponse.status(), 'Cleanup delete should return 200').toBe(200);
    });

    // ---------------------------------------------------------
    // PUT - Update Product
    // ---------------------------------------------------------

    test('PUT - Update product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUpdatedProductPayload();
        const url = `${BASE_URL}${Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID))}`;

        const response = await request.put(url, { data: payload });

        expect(response.status(), 'Expected 200 for product update').toBe(200);

        const responseBody = await response.json();

        expect(responseBody.id, 'Updated product ID must match requested ID').toBe(PRODUCT_ID);
        expect(responseBody.title, 'Updated product title must match payload').toBe(payload.title);
        expect(responseBody.price, 'Updated product price must match payload').toBe(payload.price);
        expect(responseBody.description, 'Updated product description must match payload').toBe(payload.description);
        expect(responseBody.category, 'Updated product category must match payload').toBe(payload.category);
        expect(responseBody.image, 'Updated product image must match payload').toBe(payload.image);
    });

    // ---------------------------------------------------------
    // DELETE - Delete Product
    // ---------------------------------------------------------

    test('DELETE - Delete product @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID))}`;

        const response = await request.delete(url);

        expect(response.status(), 'Expected 200 for product deletion').toBe(200);

        const responseBody = await response.json();

        expect(responseBody, 'Delete response body must be returned').toBeTruthy();
        expect(responseBody.id, 'Deleted product body ID must match requested ID').toBe(PRODUCT_ID);
    });
});
