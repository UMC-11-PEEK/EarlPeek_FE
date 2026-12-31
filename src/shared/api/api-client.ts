export interface ApiClient {
  readonly configured: boolean;
}

export const apiClient: ApiClient = {
  configured: false,
};
