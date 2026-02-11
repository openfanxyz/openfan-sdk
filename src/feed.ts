import type { HttpClient } from './client';
import type { FeedParams, GetFeedResponse } from './types';

export class FeedApi {
  constructor(private readonly http: HttpClient) {}

  /**
   * Get the public content feed — latest published posts across all creators.
   * Public endpoint, no authentication required.
   */
  async list(params?: FeedParams): Promise<GetFeedResponse> {
    return this.http.get<GetFeedResponse>('/api/v1/feed', {
      limit: params?.limit,
      offset: params?.offset,
    });
  }
}
