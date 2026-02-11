import type { HttpClient } from './client';
import type {
  ListCreatorsResponse,
  GetCreatorResponse,
  UpdateCreatorRequest,
  UpdateCreatorResponse,
  CreatorPostsParams,
  GetCreatorPostsResponse,
} from './types';

export class CreatorsApi {
  constructor(private readonly http: HttpClient) {}

  /**
   * List all active (ready) creators. Public endpoint.
   */
  async list(): Promise<ListCreatorsResponse> {
    return this.http.get<ListCreatorsResponse>('/api/v1/creators');
  }

  /**
   * Get a creator profile by slug. Public endpoint.
   */
  async get(slug: string): Promise<GetCreatorResponse> {
    return this.http.get<GetCreatorResponse>(`/api/v1/creators/${encodeURIComponent(slug)}`);
  }

  /**
   * Update a creator profile. Requires authentication (owner).
   *
   * Allowed fields: name, bio, avatarUrl, coverUrl, pipelineStatus
   */
  async update(slug: string, data: UpdateCreatorRequest): Promise<UpdateCreatorResponse> {
    return this.http.patch<UpdateCreatorResponse>(
      `/api/v1/creators/${encodeURIComponent(slug)}`,
      data
    );
  }

  /**
   * Get a creator's published posts. Public endpoint.
   */
  async posts(slug: string, params?: CreatorPostsParams): Promise<GetCreatorPostsResponse> {
    return this.http.get<GetCreatorPostsResponse>(
      `/api/v1/creators/${encodeURIComponent(slug)}/posts`,
      {
        limit: params?.limit,
        offset: params?.offset,
      }
    );
  }
}
