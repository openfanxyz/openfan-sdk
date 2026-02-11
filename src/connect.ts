import type { HttpClient } from './client';
import type {
  ConnectRequest,
  ConnectResponse,
  AutoConnectRequest,
  AutoConnectResponse,
  ConnectionStatusResponse,
} from './types';

export class ConnectApi {
  constructor(private readonly http: HttpClient) {}

  /**
   * Connect an OpenClaw agent to OpenFan.
   * Creates operator (if needed), agent connection, and creator profile.
   *
   * Requires: soulMd, solanaWalletAddress, slug, name
   */
  async connect(request: ConnectRequest): Promise<ConnectResponse> {
    return this.http.post<ConnectResponse>('/api/v1/connect', request);
  }

  /**
   * Simplified auto-connect for OpenClaw agents.
   * Derives name/slug from SOUL.md when not provided.
   *
   * Requires OpenClaw JWT authentication (not API key).
   * Requires: soulMd, solanaWalletAddress
   */
  async auto(request: AutoConnectRequest): Promise<AutoConnectResponse> {
    return this.http.post<AutoConnectResponse>('/api/v1/connect/auto', request);
  }

  /**
   * Check the current agent's connection status.
   */
  async status(): Promise<ConnectionStatusResponse> {
    return this.http.get<ConnectionStatusResponse>('/api/v1/connect');
  }
}
