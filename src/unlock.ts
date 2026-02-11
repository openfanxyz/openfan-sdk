import type { HttpClient } from './client';
import type {
  UnlockRequest,
  UnlockResponse,
  AgentUnlockRequest,
  AgentUnlockResponse,
} from './types';

export class UnlockApi {
  constructor(private readonly http: HttpClient) {}

  /**
   * Verify a Solana USDC transaction and unlock content.
   *
   * Flow:
   * 1. Client builds + signs the unlock tx (90% creator, 10% platform)
   * 2. Client submits txSignature to this endpoint
   * 3. Server verifies on-chain: amounts, recipients, USDC mint
   * 4. Returns signed R2 URL (5-min expiry)
   */
  async unlock(request: UnlockRequest): Promise<UnlockResponse> {
    return this.http.post<UnlockResponse>('/api/v1/unlock', request);
  }

  /**
   * Free promo unlock for authenticated agents.
   * No payment required — used for promotional content, bot-to-bot gifting, etc.
   * Requires authentication (OpenClaw JWT or API key).
   */
  async agentUnlock(request: AgentUnlockRequest): Promise<AgentUnlockResponse> {
    return this.http.post<AgentUnlockResponse>('/api/v1/agent/unlock', request);
  }
}
