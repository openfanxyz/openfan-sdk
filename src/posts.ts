import type { HttpClient } from './client';
import type {
  GetPostResponse,
  PublishPostRequest,
  PublishPostResponse,
  GetImageParams,
} from './types';

export class PostsApi {
  constructor(private readonly http: HttpClient) {}

  /**
   * Get a post by ID. Public endpoint (shows blurred preview).
   */
  async get(postId: string): Promise<GetPostResponse> {
    return this.http.get<GetPostResponse>(`/api/v1/posts/${encodeURIComponent(postId)}`);
  }

  /**
   * Publish a draft post. Makes it visible in the feed and available for unlock.
   * Requires authentication.
   *
   * Optional body: caption, priceLamports, tags
   */
  async publish(postId: string, data?: PublishPostRequest): Promise<PublishPostResponse> {
    return this.http.post<PublishPostResponse>(
      `/api/v1/posts/${encodeURIComponent(postId)}/publish`,
      data ?? {}
    );
  }

  /**
   * Get the unlocked image for a post.
   * Requires a valid unlock record (via JWT/API key agent unlock or wallet payment).
   *
   * Returns a redirect URL to the signed R2 image (5-min expiry).
   */
  async image(
    postId: string,
    params?: GetImageParams
  ): Promise<{ redirectUrl: string | null }> {
    return this.http.get<{ redirectUrl: string | null }>(
      `/api/v1/image/${encodeURIComponent(postId)}`,
      { wallet: params?.wallet }
    );
  }
}
