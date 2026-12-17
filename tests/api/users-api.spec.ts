import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('Users API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);

    // ---------------------------------------------------------
    // GET - All Users
    // ---------------------------------------------------------

    test('GET - All users @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);

        expect(response.status(), 'Expected 200 for GET all users').toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Users response must be an array').toBeTruthy();
        expect(responseBody.length, 'Users array must not be empty').toBeGreaterThan(0);
    });

    // ---------------------------------------------------------
    // GET - User by ID
    // ---------------------------------------------------------

    test('GET - User by ID @master @sanity @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID))}`;

        const response = await request.get(url);

        expect(response.status(), `Expected 200 for user ID ${USER_ID}`).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.id, 'Returned user ID must match requested ID').toBe(USER_ID);
        expect(typeof responseBody.email, 'User email must be a string').toBe('string');
        expect(typeof responseBody.username, 'User username must be a string').toBe('string');
    });

    // ---------------------------------------------------------
    // GET - Users with Limit
    // ---------------------------------------------------------

    test('GET - Users with limit @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT))}`;

        const response = await request.get(url);

        expect(response.status(), 'Expected 200 for users with limit').toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Limited users response must be an array').toBeTruthy();
        expect(responseBody.length, `Expected exactly ${LIMIT} users`).toBe(LIMIT);
    });

    // ---------------------------------------------------------
    // GET - Sort Users Ascending / Descending
    // ---------------------------------------------------------

    test('GET - Users sorted ascending @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_USERS_SORTED.replace('{order}', 'asc')}`;

        const response = await request.get(url);

        expect(response.status(), 'Expected 200 for users sorted ascending').toBe(200);

        const responseBody = await response.json();
        const ids = responseBody.map((user: any) => user.id);

        expect(ids.length, 'Sorted users must not be empty').toBeGreaterThan(0);

        const sortedAsc = [...ids].sort((a, b) => a - b);
        expect(ids, 'User IDs must be in ascending order').toEqual(sortedAsc);
    });

    test('GET - Users sorted descending @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.GET_USERS_SORTED.replace('{order}', 'desc')}`;

        const response = await request.get(url);

        expect(response.status(), 'Expected 200 for users sorted descending').toBe(200);

        const responseBody = await response.json();
        const ids = responseBody.map((user: any) => user.id);

        expect(ids.length, 'Sorted users must not be empty').toBeGreaterThan(0);

        const sortedDesc = [...ids].sort((a, b) => b - a);
        expect(ids, 'User IDs must be in descending order').toEqual(sortedDesc);
    });

    // ---------------------------------------------------------
    // POST - Create User
    // ---------------------------------------------------------

    test('POST - Create user @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUserPayload();

        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
            data: payload
        });

        expect(response.status(), 'Expected 201 for user creation').toBe(201);

        const responseBody = await response.json();

        expect(responseBody.id, 'Created user must have an id').toBeTruthy();
        expect(typeof responseBody.id, 'Created user id must be a number').toBe('number');

        // Validate the submitted user information is valid as per API contract
        expect(payload.email, 'Payload email must be present').toBeTruthy();
        expect(payload.username, 'Payload username must be present').toBeTruthy();

        // Cleanup
        const deleteResponse = await request.delete(
            `${BASE_URL}${Routes.DELETE_USER.replace('{id}', String(responseBody.id))}`
        );
        expect(deleteResponse.status(), 'Cleanup delete should return 200').toBe(200);
    });

    // ---------------------------------------------------------
    // PUT - Update User
    // ---------------------------------------------------------

    test('PUT - Update user @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUserUpdatePayload();
        const url = `${BASE_URL}${Routes.UPDATE_USER.replace('{id}', String(USER_ID))}`;

        const response = await request.put(url, { data: payload });

        expect(response.status(), 'Expected 200 for user update').toBe(200);

        const responseBody = await response.json();

        expect(responseBody.username, 'Updated username must match payload').toBe(payload.username);
        expect(responseBody.email, 'Updated email must match payload').toBe(payload.email);
        expect(responseBody.name.firstname, 'Updated firstname must match payload').toBe(payload.name.firstname);
        expect(responseBody.name.lastname, 'Updated lastname must match payload').toBe(payload.name.lastname);
        expect(responseBody.phone, 'Updated phone must match payload').toBe(payload.phone);
        expect(responseBody.address.city, 'Updated city must match payload').toBe(payload.address.city);
    });

    // ---------------------------------------------------------
    // DELETE - Delete User
    // ---------------------------------------------------------

    test('DELETE - Delete user @master @regression @api', async ({ request }) => {
        const url = `${BASE_URL}${Routes.DELETE_USER.replace('{id}', String(USER_ID))}`;

        const response = await request.delete(url);

        expect(response.status(), 'Expected 200 for user deletion').toBe(200);

        const responseBody = await response.json();

        expect(responseBody, 'Delete response body must be returned').toBeTruthy();
        expect(responseBody.id, 'Deleted user body ID must match requested ID').toBe(USER_ID);
    });
});
