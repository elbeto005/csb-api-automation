import { test, expect } from '@playwright/test';
import { RestfulBookerClient } from '../../src/helpers/apiClient';
import { createValidBooking } from '../../src/helpers/bookingFactory';
import { env } from '../../src/config/env';

test('DEL-01: delete booking with valid token', async ({ request }) => {
  const client = new RestfulBookerClient(request);

  const loginResponse = await client.login(env.authUsername, env.authPassword);
  const loginBody = await loginResponse.json();
  const token = loginBody.token;

  const newBooking = createValidBooking();
  const createResponse = await client.createBooking(newBooking);
  const created = await createResponse.json();

  const response = await client.deleteBooking(created.bookingid, token);

  // This API responds with 201 (not 200/204) when the DELETE is successful.
  expect(response.status()).toBe(201);
});

test('DEL-02: delete non-existing booking', async ({ request }) => {
  const client = new RestfulBookerClient(request);

  const loginResponse = await client.login(env.authUsername, env.authPassword);
  const loginBody = await loginResponse.json();
  const token = loginBody.token;

  const response = await client.deleteBooking(999999, token);

  expect([404, 405]).toContain(response.status());
});