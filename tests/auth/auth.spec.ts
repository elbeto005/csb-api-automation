import { test, expect } from '@playwright/test';
import { RestfulBookerClient } from '../../src/helpers/apiClient';
import { env } from '../../src/config/env';

test('AUTH-01: login with valid credentials', async ({ request }) => {
  const client = new RestfulBookerClient(request);

  const response = await client.login(env.authUsername, env.authPassword);
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.token).toBeDefined();
  expect(typeof body.token).toBe('string');
});

test('AUTH-02: login with incorrect password', async ({ request }) => {
  const client = new RestfulBookerClient(request);

  const response = await client.login(env.authUsername, 'wrong-password');
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.token).toBeUndefined();
  expect(body.reason).toBe('Bad credentials');
});