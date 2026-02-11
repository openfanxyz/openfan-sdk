import type { OpenFanClientConfig, ApiError } from './types';

export class OpenFanApiError extends Error {
  public readonly status: number;
  public readonly body: ApiError;

  constructor(status: number, body: ApiError) {
    super(body.error || `API error ${status}`);
    this.name = 'OpenFanApiError';
    this.status = status;
    this.body = body;
  }
}

export class HttpClient {
  private readonly baseUrl: string;
  private readonly token: string | undefined;
  private readonly fetchFn: typeof globalThis.fetch;

  constructor(config: OpenFanClientConfig) {
    this.baseUrl = config.baseUrl.replace(/\/+$/, '');
    this.token = config.token;
    this.fetchFn = config.fetch ?? globalThis.fetch;
  }

  async request<T>(
    method: string,
    path: string,
    options?: {
      body?: unknown;
      params?: Record<string, string | number | undefined>;
      headers?: Record<string, string>;
    }
  ): Promise<T> {
    const url = new URL(`${this.baseUrl}${path}`);

    if (options?.params) {
      for (const [key, value] of Object.entries(options.params)) {
        if (value !== undefined) {
          url.searchParams.set(key, String(value));
        }
      }
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options?.headers,
    };

    if (this.token) {
      headers['Authorization'] = this.token.startsWith('Bearer ')
        ? this.token
        : `Bearer ${this.token}`;
    }

    const response = await this.fetchFn(url.toString(), {
      method,
      headers,
      body: options?.body ? JSON.stringify(options.body) : undefined,
    });

    if (response.status === 204) {
      return undefined as T;
    }

    // Handle redirects (image endpoint returns redirect)
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location');
      return { redirectUrl: location } as T;
    }

    const data = await response.json();

    if (!response.ok) {
      throw new OpenFanApiError(response.status, data as ApiError);
    }

    return data as T;
  }

  async get<T>(
    path: string,
    params?: Record<string, string | number | undefined>,
    headers?: Record<string, string>
  ): Promise<T> {
    return this.request<T>('GET', path, { params, headers });
  }

  async post<T>(
    path: string,
    body?: unknown,
    headers?: Record<string, string>
  ): Promise<T> {
    return this.request<T>('POST', path, { body, headers });
  }

  async patch<T>(
    path: string,
    body?: unknown,
    headers?: Record<string, string>
  ): Promise<T> {
    return this.request<T>('PATCH', path, { body, headers });
  }
}
