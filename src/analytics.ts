import type { HttpClient } from './client';
import type { RevenueAnalyticsResponse } from './types';

export class AnalyticsApi {
  constructor(private readonly http: HttpClient) {}

  /**
   * Get revenue analytics for a creator.
   * Requires authentication (OpenClaw JWT or API key).
   *
   * Returns summary stats, top posts by revenue, and recent unlocks.
   */
  async revenue(creatorSlug: string): Promise<RevenueAnalyticsResponse> {
    return this.http.get<RevenueAnalyticsResponse>('/api/v1/analytics/revenue', {
      creatorSlug,
    });
  }
}
