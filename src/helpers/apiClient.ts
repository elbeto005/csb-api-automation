import { APIRequestContext, APIResponse } from '@playwright/test';

export class RestfulBookerClient {
  request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async login(username: string, password: string): Promise<APIResponse> {
    const response = await this.request.post('/auth', {
      data: {
        username: username,
        password: password,
      },
    });
    return response;
  }

  async getAllBookings(): Promise<APIResponse> {
    const response = await this.request.get('/booking');
    return response;
  }

  async getBookingById(id: number): Promise<APIResponse> {
    const response = await this.request.get('/booking/' + id);
    return response;
  }

  async createBooking(payload: object): Promise<APIResponse> {
    const response = await this.request.post('/booking', {
      data: payload,
    });
    return response;
  }

  async updateBooking(id: number, payload: object, token: string): Promise<APIResponse> {
    const response = await this.request.put('/booking/' + id, {
      data: payload,
      headers: {
        Cookie: 'token=' + token,
      },
    });
    return response;
  }

  async updateBookingWithoutToken(id: number, payload: object): Promise<APIResponse> {
    const response = await this.request.put('/booking/' + id, {
      data: payload,
    });
    return response;
  }

  async deleteBooking(id: number, token: string): Promise<APIResponse> {
    const response = await this.request.delete('/booking/' + id, {
      headers: {
        Cookie: 'token=' + token,
      },
    });
    return response;
  }
}