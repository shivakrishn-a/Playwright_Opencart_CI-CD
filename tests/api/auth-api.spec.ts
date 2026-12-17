import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

// Use override so the .env USERNAME/PASSWORD values win over OS variables (Windows sets USERNAME)
dotenv.config({ override: true });

test.describe('Authentication API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USERNAME = process.env.USERNAME || '';
    const PASSWORD = process.env.PASSWORD || '';

    // ---------------------------------------------------------
    // POST - Successful Login
    // ---------------------------------------------------------

    test('POST - Valid login returns token @master @sanity @api', async ({ request }) => {
        expect(USERNAME, 'USERNAME must be configured in .env').toBeTruthy();
        expect(PASSWORD, 'PASSWORD must be configured in .env').toBeTruthy();

        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: { username: USERNAME, password: PASSWORD }
        });

        expect(response.status(), 'Expected 201 for valid login').toBe(201);

        const responseBody = await response.json();

        expect(responseBody.token, 'Response must contain a token').toBeTruthy();
        expect(typeof responseBody.token, 'Token must be a string').toBe('string');
        expect(responseBody.token.trim().length, 'Token must not be empty').toBeGreaterThan(0);
    });

    // ---------------------------------------------------------
    // POST - Invalid Login
    // ---------------------------------------------------------

    test('POST - Invalid login returns 401 @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateInvalidLoginPayload();

        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: payload
        });

        expect(response.status(), 'Expected 401 for invalid login').toBe(401);

        const responseText = (await response.text()).trim();

        expect(responseText, 'Expected authentication error message').toBe('username or password is incorrect');
    });
});
