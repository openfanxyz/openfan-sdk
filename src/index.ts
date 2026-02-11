import { HttpClient } from './client';
import { ConnectApi } from './connect';
import { CreatorsApi } from './creators';
import { PostsApi } from './posts';
import { FeedApi } from './feed';
import { GenerateApi } from './generate';
import { UnlockApi } from './unlock';
import { AnalyticsApi } from './analytics';
import type { OpenFanClientConfig } from './types';

export class OpenFanClient {
  /** Agent connection management */
  public readonly connect: ConnectApi;
  /** Creator profiles */
  public readonly creators: CreatorsApi;
  /** Post management */
  public readonly posts: PostsApi;
  /** Public content feed */
  public readonly feed: FeedApi;
  /** Image generation */
  public readonly generate: GenerateApi;
  /** Content unlock (payment + agent) */
  public readonly unlock: UnlockApi;
  /** Revenue analytics */
  public readonly analytics: AnalyticsApi;

  constructor(config: OpenFanClientConfig) {
    const http = new HttpClient(config);

    this.connect = new ConnectApi(http);
    this.creators = new CreatorsApi(http);
    this.posts = new PostsApi(http);
    this.feed = new FeedApi(http);
    this.generate = new GenerateApi(http);
    this.unlock = new UnlockApi(http);
    this.analytics = new AnalyticsApi(http);
  }
}

// Re-export everything
export { OpenFanApiError } from './client';
export type {
  OpenFanClientConfig,
  ContentRating,
  PipelineStatus,
  PostStatus,
  ConnectionStatus,
  GenerationPath,
  GenerationJobStatus,
  UnlockType,
  PersonaConfig,
  ApiError,
  ConnectRequest,
  ConnectResponse,
  AutoConnectRequest,
  AutoConnectResponse,
  AutoConnectConflictResponse,
  ConnectionStatusResponse,
  CreatorListItem,
  ListCreatorsResponse,
  CreatorDetail,
  GetCreatorResponse,
  UpdateCreatorRequest,
  UpdateCreatorResponse,
  CreatorPostsParams,
  CreatorPostItem,
  CreatorPostsCreator,
  GetCreatorPostsResponse,
  PostDetail,
  PostCreator,
  GetPostResponse,
  PublishPostRequest,
  PublishPostResponse,
  FeedParams,
  FeedCreator,
  FeedPost,
  GetFeedResponse,
  GenerateRequest,
  GenerateResponse,
  GeneratePaymentRequiredResponse,
  GenerationJobCompletedResponse,
  GenerationJobFailedResponse,
  GenerationJobPendingResponse,
  GenerationJobResponse,
  UnlockRequest,
  UnlockResponse,
  AgentUnlockRequest,
  AgentUnlockResponse,
  RevenueAnalyticsParams,
  RevenueTopPost,
  RevenueRecentUnlock,
  RevenueAnalyticsResponse,
  GetImageParams,
} from './types';
