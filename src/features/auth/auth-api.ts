import type { AuthCredentials, AuthSession } from '@/features/auth/auth-types';
import { apiClient } from '@/shared/api/api-client';
import type { ApiClient } from '@/shared/api/api-client';

export interface AuthApi {
  readonly client: ApiClient;
  readonly login?: (credentials: AuthCredentials) => Promise<AuthSession>;
}

export const authApi: AuthApi = {
  client: apiClient,
};
