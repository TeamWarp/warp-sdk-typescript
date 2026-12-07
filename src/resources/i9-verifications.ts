// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';
import { path as __scalarPath } from '../internal/utils/path';
import type * as DeductionsAPI from './benefits/deductions';

export class I9Verifications extends APIResource {
  /**
   * List current and retained company I-9 verifications in all workflow states, newest first. The API key must have workers profile and compliance read scope.
   *
   * @param {I9VerificationListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<I9VerificationListResponse>} Success
   *
   * @example
   * ```ts
   * const i9Verification = await client.i9Verifications.list();
   * ```
   */
  list(
    query: I9VerificationListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<I9VerificationListResponse> {
    return this._client.get('/v1/i9_verifications', { query, ...options });
  }

  /**
   * Get a specific I-9 verification by its id. The API key must have workers profile and compliance read scope.
   *
   * @param {string} id - The tag of the i9 verification.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PublicI9Verification>}
   *
   * @example
   * ```ts
   * const publicI9Verification = await client.i9Verifications.get('i9v_1234');
   * ```
   */
  get(id: string, options?: RequestOptions): APIPromise<PublicI9Verification> {
    return this._client.get(__scalarPath`/v1/i9_verifications/${id}`, options);
  }
}

/**
 * I-9 workflow metadata and basic worker information without document contents or file links.
 */
export interface PublicI9Verification {
  /**
   * The tag of the i9 verification.
   * @pattern ^i9v_
   */
  id: string;
  /**
   * Basic identifying information for a worker associated with another resource.
   */
  worker: DeductionsAPI.PublicWorkerReference;
  status: 'not_started' | 'awaiting_worker' | 'awaiting_admin' | 'verified';
  /**
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  startDate: string;
  /**
   * @format date-time
   */
  verifiedAt: string | null;
  /**
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  retentionUntil: string | null;
  /**
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  dueDate: string | null;
}

export interface I9VerificationListParams {
  limit?: string;
  /**
   * The tag of the i9 verification.
   * @pattern ^i9v_
   */
  afterId?: string;
  /**
   * The tag of the i9 verification.
   * @pattern ^i9v_
   */
  beforeId?: string;
  /**
   * Worker IDs to include, supplied as repeated parameters. Omit for all workers. Unknown or foreign IDs contribute no matches.
   * @minItems 1
   */
  workerIds?: Array<string>;
  /**
   * Statuses to include, supplied as repeated parameters. Omit for all workflow states.
   * @minItems 1
   */
  statuses?: Array<'not_started' | 'awaiting_worker' | 'awaiting_admin' | 'verified'>;
}

export interface I9VerificationListResponse {
  hasMore: boolean;
  /**
   * @minimum -9007199254740991
   * @maximum 9007199254740991
   */
  count: number;
  data: Array<PublicI9Verification>;
}
export declare namespace I9Verifications {
  export {
    type PublicI9Verification as PublicI9Verification,
    type I9VerificationListResponse as I9VerificationListResponse,
    type I9VerificationListParams as I9VerificationListParams,
  };
}
