import { test, expect } from '@playwright/test';
import { RestfulBookerClient } from '../../src/helpers/apiClient';
import { createValidBooking, createBookingWithoutFirstname } from '../../src/helpers/bookingFactory';

test('POST-01: create booking with valid payload', async ({ request }) => {
  const client = new RestfulBookerClient(request);

  const payload = createValidBooking();
  const response = await client.createBooking(payload);
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.bookingid).toBeDefined();
  expect(body.booking.firstname).toBe(payload.firstname);
  expect(body.booking.totalprice).toBe(payload.totalprice);
});

test('POST-02: create booking without firstname', async ({ request }) => {
  const client = new RestfulBookerClient(request);

  const payload = createBookingWithoutFirstname();
  const response = await client.createBooking(payload);
  const bodyAsText = await response.text();

  // The API responds with 500 (Internal Server Error) in plain text when a
  // required field like firstname is missing, instead of a 400 with JSON.
  expect(response.status()).toBe(500);
  expect(bodyAsText).toContain('Internal Server Error');
});