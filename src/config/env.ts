import * as dotenv from 'dotenv';

dotenv.config({ quiet: true });

/**
 * Centralized project configuration.
 * All variables are read from .env (see .env.example).
 * Never hardcode baseURL or credentials directly in the tests.
 */
export const env = {
  baseURL: process.env.BASE_URL ?? 'https://restful-booker.herokuapp.com',
  authUsername: process.env.AUTH_USERNAME ?? 'admin',
  authPassword: process.env.AUTH_PASSWORD ?? 'password123',
};