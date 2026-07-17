import { test, expect } from '@playwright/test';
import { RestfulBookerClient } from '../../src/helpers/apiClient';
import { createValidBooking } from '../../src/helpers/bookingFactory';
import { env } from '../../src/config/env';

test('PUT-01: update existing booking with valid token', async ({ request }) => {
  const client = new RestfulBookerClient(request);

  const loginResponse = await client.login(env.authUsername, env.authPassword);
  const loginBody = await loginResponse.json();
  const token = loginBody.token;

  const originalBooking = createValidBooking();
  const createResponse = await client.createBooking(originalBooking);
  const created = await createResponse.json();

  const updatedBooking = createValidBooking();
  updatedBooking.firstname = 'AlbertoUpdated';

  const response = await client.updateBooking(created.bookingid, updatedBooking, token);
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.firstname).toBe('AlbertoUpdated');
});

test('PUT-02: update without valid token', async ({ request }) => {
  const client = new RestfulBookerClient(request);

  const originalBooking = createValidBooking();
  const createResponse = await client.createBooking(originalBooking);
  const created = await createResponse.json();

  const updatedBooking = createValidBooking();
  updatedBooking.firstname = 'ShouldNotApply';

  const response = await client.updateBookingWithoutToken(created.bookingid, updatedBooking);

  expect([401, 403, 405]).toContain(response.status());
});