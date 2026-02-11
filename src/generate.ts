import type { HttpClient } from './client';
import type {
  GenerateRequest,
  GenerateResponse,
  GenerationJobResponse,
} from './types';

export class GenerateApi {
  constructor(private readonly http: HttpClient) {}

  /**
   * Trigger image generation for a creator.
   * Requires authentication.
   *
   * For self-hosted RunPod: no payment needed.
   * For platform generation: include paymentTxSignature (USDC on Solana).
   *
   * Returns a job ID to poll for status.
   */
  async create(request: GenerateRequest): Promise<GenerateResponse> {
    return this.http.post<GenerateResponse>('/api/v1/generate', request);
  }

  /**
   * Poll a generation job for status.
   * Requires authentication.
   *
   * Returns one of:
   * - pending/running: still processing
   * - completed: images ready, draft posts created
   * - failed: generation failed with error
   */
  async poll(jobId: string): Promise<GenerationJobResponse> {
    return this.http.get<GenerationJobResponse>(
      `/api/v1/generate/${encodeURIComponent(jobId)}`
    );
  }

  /**
   * Helper: generate and poll until completion or failure.
   * Polls at the specified interval (default 2000ms).
   * Times out after maxAttempts (default 60).
   *
   * Returns the final job response (completed or failed).
   */
  async createAndWait(
    request: GenerateRequest,
    options?: { pollIntervalMs?: number; maxAttempts?: number }
  ): Promise<GenerationJobResponse> {
    const { pollIntervalMs = 2000, maxAttempts = 60 } = options ?? {};

    const { jobId } = await this.create(request);

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      await sleep(pollIntervalMs);

      const status = await this.poll(jobId);

      if (status.status === 'completed' || status.status === 'failed') {
        return status;
      }
    }

    return {
      jobId,
      status: 'failed',
      error: `Polling timed out after ${maxAttempts} attempts`,
    };
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
