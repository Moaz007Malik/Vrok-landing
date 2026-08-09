/**
 * Request / response contract documentation as TypeScript types.
 * Runtime validation lives in ../validation.
 */
export type {
  RegisterInput,
  LoginInput,
  UpdateProfileInput,
  UpdatePreferencesInput,
  PaginationInput,
  LicenseValidateInput,
  AccessRequestInput,
  GrantSubscriptionInput,
  ExtendSubscriptionInput,
  RecordPaymentInput,
  CouponCreateInput,
  SyncRequestInput,
  CreateTicketInput,
} from '../validation/index.js';

export type {
  ApiResponse,
  ApiError,
  PaginatedResponse,
  SyncPayload,
  SyncRequest,
  LicenseValidationRequest,
  LicenseValidationResponse,
  LoginResponse,
  RegisterResponse,
} from '../interfaces/api.js';

export { ApiRoutes } from './routes.js';
export * from './routes.js';
