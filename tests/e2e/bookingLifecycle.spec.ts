import { test, expect } from '@playwright/test';
import { RestfulBookerClient } from '../../src/helpers/apiClient';
import { createValidBooking } from '../../src/helpers/bookingFactory';
import { env } from '../../src/config/env';

test('E2E-01: complete lifecycle of a booking', async ({ request }) => {
    const client = new RestfulBookerClient(request);

    // 1. AUTH: get the token
    const loginResponse = await client.login(env.authUsername, env.authPassword);
    const loginBody = await loginResponse.json();
    const token = loginBody.token;
    expect(loginResponse.status()).toBe(200);
    expect(token).toBeDefined();

    // 2. CREATE: create a new booking
    const initialBooking = createValidBooking();
    initialBooking.firstname = 'E2E-Initial';
    const createResponse = await client.createBooking(initialBooking);
    const created = await createResponse.json();
    const bookingId = created.bookingid;
    expect(createResponse.status()).toBe(200);
    expect(bookingId).toBeDefined();

    // 3. GET: verify the booking was created correctly
    const getAfterCreate = await client.getBookingById(bookingId);
    const createdBooking = await getAfterCreate.json();
    expect(getAfterCreate.status()).toBe(200);
    expect(createdBooking.firstname).toBe('E2E-Initial');

    // 4. UPDATE: update the booking using the token from step 1
    const updatedBooking = createValidBooking()
    updatedBooking.firstname = 'E2E-Updated';
    const updateResponse = await client.updateBooking(bookingId, updatedBooking, token);
    expect(updateResponse.status()).toBe(200);

    // 5. GET: verify the change was applied
    const getAfterUpdate = await client.getBookingById(bookingId);
    const verifiedUpdatedBooking = await getAfterUpdate.json()
    expect(getAfterUpdate.status()).toBe(200);
    expect(verifiedUpdatedBooking.firstname).toBe('E2E-Updated');

    // 6. DELETE: delete the booking using the same token
    const deleteResponse = await client.deleteBooking(bookingId, token);
    expect(deleteResponse.status()).toBe(201);

    // 7. GET: verify it no longer exists (404)
    const getAfterDelete = await client.getBookingById(bookingId)
    expect(getAfterDelete.status()).toBe(404);
});