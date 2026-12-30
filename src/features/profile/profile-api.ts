import type { ProfileSummary } from '@/features/profile/profile-types';
import { apiClient } from '@/shared/api/api-client';
import type { ApiClient } from '@/shared/api/api-client';

export interface ProfileApi {
  readonly client: ApiClient;
  readonly fetchProfile?: () => Promise<ProfileSummary>;
}

export const profileApi: ProfileApi = {
  client: apiClient,
};
