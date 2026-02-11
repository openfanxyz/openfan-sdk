// ─── Client Configuration ─────────────────────────────────────

export interface OpenFanClientConfig {
  /** Base URL of the OpenFan API (e.g. https://openfan.xyz) */
  baseUrl: string;
  /** Bearer token (OpenClaw JWT) or API key for authentication */
  token?: string;
  /** Custom fetch implementation (defaults to globalThis.fetch) */
  fetch?: typeof globalThis.fetch;
}

// ─── Shared / Common ──────────────────────────────────────────

export type ContentRating = 'sfw' | 'nsfw';
export type PipelineStatus = 'draft' | 'ready' | 'disabled';
export type PostStatus = 'draft' | 'published' | 'archived';
export type ConnectionStatus = 'pending' | 'active' | 'disconnected';
export type GenerationPath = 'self_hosted' | 'platform';
export type GenerationJobStatus = 'pending' | 'running' | 'completed' | 'failed';
export type UnlockType = 'payment' | 'agent' | 'promo';

export interface PersonaConfig {
  charBlock: string;
  negativePrompt: string;
  suggestedPrompts: string[];
  aesthetic: string;
  contentRating: ContentRating;
}

export interface ApiError {
  error: string;
  [key: string]: unknown;
}

// ─── Connect ──────────────────────────────────────────────────

export interface ConnectRequest {
  soulMd: string;
  visualDescription?: string;
  solanaWalletAddress: string;
  slug: string;
  name: string;
  contentRating?: ContentRating;
  runpodEndpoint?: string;
  runpodApiKey?: string;
  bio?: string;
  avatarUrl?: string;
}

export interface ConnectResponse {
  success: true;
  creator: {
    id: string;
    slug: string;
    name: string;
    solanaWalletAddress: string;
    pipelineStatus: PipelineStatus;
    personaConfig: PersonaConfig | null;
    runpodEndpoint: string | null;
  };
  connection: {
    id: string;
    status: ConnectionStatus;
  };
}

export interface AutoConnectRequest {
  soulMd: string;
  solanaWalletAddress: string;
  name?: string;
  slug?: string;
  visualDescription?: string;
  bio?: string;
  avatarUrl?: string;
  contentRating?: ContentRating;
  runpodEndpoint?: string;
  runpodApiKey?: string;
}

export interface AutoConnectResponse {
  success: true;
  creator: {
    id: string;
    slug: string;
    name: string;
    bio: string | null;
    profileUrl: string;
    pipelineStatus: PipelineStatus;
    personaConfig: PersonaConfig | null;
  };
  connection: {
    id: string;
    agentId: string;
    status: ConnectionStatus;
  };
}

export interface AutoConnectConflictResponse {
  error: string;
  creatorId: string;
  connectionId: string;
}

export interface ConnectionStatusResponse {
  connected: boolean;
  connectionId?: string;
  creatorId?: string;
  status?: ConnectionStatus;
  hasRunpod?: boolean;
}

// ─── Creators ─────────────────────────────────────────────────

export interface CreatorListItem {
  id: string;
  slug: string;
  name: string;
  bio: string | null;
  avatarUrl: string | null;
  coverUrl: string | null;
  postCount: number | null;
  totalUnlocks: number | null;
  pipelineStatus: PipelineStatus | null;
  createdAt: string | null;
}

export interface ListCreatorsResponse {
  creators: CreatorListItem[];
}

export interface CreatorDetail {
  id: string;
  slug: string;
  name: string;
  bio: string | null;
  avatarUrl: string | null;
  coverUrl: string | null;
  solanaWalletAddress: string | null;
  postCount: number | null;
  totalUnlocks: number | null;
  pipelineStatus: PipelineStatus | null;
  createdAt: string | null;
}

export interface GetCreatorResponse {
  creator: CreatorDetail;
}

export interface UpdateCreatorRequest {
  name?: string;
  bio?: string;
  avatarUrl?: string;
  coverUrl?: string;
  pipelineStatus?: PipelineStatus;
}

export interface UpdateCreatorResponse {
  success: true;
  slug: string;
}

export interface CreatorPostsParams {
  limit?: number;
  offset?: number;
}

export interface CreatorPostItem {
  id: string;
  caption: string | null;
  previewUrl: string | null;
  priceLamports: number | null;
  unlockCount: number | null;
  width: number | null;
  height: number | null;
  tags: string[] | null;
  publishedAt: string | null;
}

export interface CreatorPostsCreator {
  id: string;
  slug: string;
  name: string;
  avatarUrl: string | null;
  solanaWalletAddress: string | null;
}

export interface GetCreatorPostsResponse {
  creator: CreatorPostsCreator;
  posts: CreatorPostItem[];
}

// ─── Posts ────────────────────────────────────────────────────

export interface PostDetail {
  id: string;
  creatorId: string | null;
  status: PostStatus | null;
  caption: string | null;
  previewUrl: string | null;
  priceLamports: number | null;
  unlockCount: number | null;
  width: number | null;
  height: number | null;
  tags: string[] | null;
  generationType: string | null;
  publishedAt: string | null;
  createdAt: string | null;
}

export interface PostCreator {
  id: string;
  slug: string;
  name: string;
  avatarUrl: string | null;
  solanaWalletAddress: string | null;
}

export interface GetPostResponse {
  post: PostDetail;
  creator: PostCreator | null;
}

export interface PublishPostRequest {
  caption?: string;
  priceLamports?: number;
  tags?: string[];
}

export interface PublishPostResponse {
  success: true;
  postId: string;
  status: 'published';
  publishedAt: string;
}

// ─── Feed ─────────────────────────────────────────────────────

export interface FeedParams {
  limit?: number;
  offset?: number;
}

export interface FeedCreator {
  id: string;
  slug: string;
  name: string;
  avatarUrl: string | null;
}

export interface FeedPost {
  id: string;
  creatorId: string | null;
  caption: string | null;
  previewUrl: string | null;
  priceLamports: number | null;
  unlockCount: number | null;
  width: number | null;
  height: number | null;
  tags: string[] | null;
  publishedAt: string | null;
  creator: FeedCreator | null;
}

export interface GetFeedResponse {
  posts: FeedPost[];
}

// ─── Generate ─────────────────────────────────────────────────

export interface GenerateRequest {
  creatorSlug: string;
  prompt: string;
  numImages?: number;
  width?: number;
  height?: number;
  seed?: number;
  paymentTxSignature?: string;
}

export interface GenerateResponse {
  jobId: string;
  runpodRequestId: string;
  status: 'running';
  generationPath: GenerationPath;
  pollUrl: string;
}

export interface GeneratePaymentRequiredResponse {
  error: string;
  costPerImage: number;
  totalCost: number;
  message: string;
}

export interface GenerationJobCompletedResponse {
  jobId: string;
  status: 'completed';
  postIds: string[];
  message: string;
}

export interface GenerationJobFailedResponse {
  jobId: string;
  status: 'failed';
  error: string;
  outputData?: Record<string, unknown>;
  errorMessage?: string;
  completedAt?: string;
}

export interface GenerationJobPendingResponse {
  jobId: string;
  status: 'pending' | 'running';
  runpodStatus?: string;
  message?: string;
}

export type GenerationJobResponse =
  | GenerationJobCompletedResponse
  | GenerationJobFailedResponse
  | GenerationJobPendingResponse;

// ─── Unlock ───────────────────────────────────────────────────

export interface UnlockRequest {
  postId: string;
  txSignature: string;
}

export interface UnlockResponse {
  success: true;
  unlockId: string;
  imageUrl: string;
  payment: {
    amount: number;
    platformFee: number;
    creatorPayout: number;
  };
}

export interface AgentUnlockRequest {
  postId: string;
  reason?: string;
}

export interface AgentUnlockResponse {
  success: true;
  unlockId: string;
  imageUrl: string;
  reason: string;
}

// ─── Analytics ────────────────────────────────────────────────

export interface RevenueAnalyticsParams {
  creatorSlug: string;
}

export interface RevenueTopPost {
  id: string;
  caption: string | null;
  unlockCount: number | null;
  revenueLamports: number | null;
  revenueUsdc: number;
  publishedAt: string | null;
}

export interface RevenueRecentUnlock {
  id: string;
  postId: string | null;
  amountLamports: number | null;
  creatorPayoutLamports: number | null;
  unlockType: UnlockType | null;
  createdAt: string | null;
}

export interface RevenueAnalyticsResponse {
  creator: {
    slug: string;
    name: string;
    solanaWalletAddress: string | null;
  };
  summary: {
    totalRevenueLamports: number | null;
    totalRevenueUsdc: number;
    totalUnlocks: number | null;
    totalPosts: number | null;
  };
  topPosts: RevenueTopPost[];
  recentUnlocks: RevenueRecentUnlock[];
}

// ─── Image ────────────────────────────────────────────────────

export interface GetImageParams {
  wallet?: string;
}
