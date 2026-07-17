import { test, expect } from '@playwright/test';
import { RestfulBookerClient } from '../../src/helpers/apiClient';
import { createValidBooking } from '../../src/helpers/bookingFactory';

test('GET-01: list all bookings', async ({ request }) => {
  const client = new RestfulBookerClient(request);

  const response = await client.getAllBookings();
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(Array.isArray(body)).toBe(true);
  expect(body.length).toBeGreaterThan(0);
});

test('GET-02: get booking by existing ID', async ({ request }) => {
  const client = new RestfulBookerClient(request);

  const newBooking = createValidBooking();
  const createResponse = await client.createBooking(newBooking);
  const created = await createResponse.json();

  const response = await client.getBookingById(created.bookingid);
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.firstname).toBeDefined();
  expect(body.lastname).toBeDefined();
  expect(body.totalprice).toBeDefined();
  expect(body.bookingdates).toBeDefined();
});

test('GET-03: get booking with non-existing ID', async ({ request }) => {
  const client = new RestfulBookerClient(request);

  const response = await client.getBookingById(99999);

  expect(response.status()).toBe(404);
});