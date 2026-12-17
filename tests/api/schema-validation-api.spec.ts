import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import Ajv from 'ajv';
import * as path from 'path';
import { Routes } from '../../api/endpoints/routes';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

test.describe('JSON Schema Validation API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const CART_ID = Number(process.env.CART_ID ?? 1);
    const ajv = new Ajv();

    // ---------------------------------------------------------
    // SCHEMA - Product Response
    // ---------------------------------------------------------

    test('SCHEMA - Product response matches schema @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID))}`;

        const response = await request.get(url);

        expect(response.status(), `Expected 200 for product ID ${PRODUCT_ID}`).toBe(200);

        const responseBody = await response.json();
        const schema = DataProvider.readJson(path.join(__dirname, '../../api/schemas/product_api_schema.json'));

        const validate = ajv.compile(schema);
        const isValid = validate(responseBody);

        expect(isValid, `Product schema validation failed: ${JSON.stringify(validate.errors)}`).toBeTruthy();
    });

    // ---------------------------------------------------------
    // SCHEMA - User Response
    // ---------------------------------------------------------

    test('SCHEMA - User response matches schema @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID))}`;

        const response = await request.get(url);

        expect(response.status(), `Expected 200 for user ID ${USER_ID}`).toBe(200);

        const responseBody = await response.json();
        const schema = DataProvider.readJson(path.join(__dirname, '../../api/schemas/user_api_schema.json'));

        const validate = ajv.compile(schema);
        const isValid = validate(responseBody);

        expect(isValid, `User schema validation failed: ${JSON.stringify(validate.errors)}`).toBeTruthy();
    });

    // ---------------------------------------------------------
    // SCHEMA - Cart Response
    // ---------------------------------------------------------

    test('SCHEMA - Cart response matches schema @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID))}`;

        const response = await request.get(url);

        expect(response.status(), `Expected 200 for cart ID ${CART_ID}`).toBe(200);

        const responseBody = await response.json();
        const schema = DataProvider.readJson(path.join(__dirname, '../../api/schemas/cart_api_schema.json'));

        const validate = ajv.compile(schema);
        const isValid = validate(responseBody);

        expect(isValid, `Cart schema validation failed: ${JSON.stringify(validate.errors)}`).toBeTruthy();
    });
});
