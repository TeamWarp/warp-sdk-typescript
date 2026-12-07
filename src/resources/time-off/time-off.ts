// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import * as PoliciesAPI from './policies';
import { Policies, type PolicyListResponse, type PolicyGetResponse, type PolicyListParams } from './policies';

export class TimeOff extends APIResource {
  policies: PoliciesAPI.Policies = new PoliciesAPI.Policies(this._client);

  /**
   * Time off assignments are mappings between workers and time off policies. Useful for finding out which policies a worker is assigned to, or which workers are assigned to a given policy.
   *
   * @param {TimeOffListAssignmentsParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<TimeOffListAssignmentsResponse>} Success
   *
   * @example
   * ```ts
   * const timeOff = await client.timeOff.listAssignments();
   * ```
   */
  listAssignments(
    query: TimeOffListAssignmentsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TimeOffListAssignmentsResponse> {
    return this._client.get('/v1/time_off/assignments', { query, ...options });
  }

  /**
   * Get worker remaining time-off balances.
   *
   * @param {TimeOffListBalancesParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<TimeOffListBalancesResponse>} Success
   *
   * @example
   * ```ts
   * const timeOff = await client.timeOff.listBalances();
   * ```
   */
  listBalances(
    query: TimeOffListBalancesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TimeOffListBalancesResponse> {
    return this._client.get('/v1/time_off/balances', { query, ...options });
  }

  /**
   * Get the time off requests that workers in your company have made.
   *
   * @param {TimeOffListRequestsParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<TimeOffListRequestsResponse>} Success
   *
   * @example
   * ```ts
   * const timeOff = await client.timeOff.listRequests();
   * ```
   */
  listRequests(
    query: TimeOffListRequestsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TimeOffListRequestsResponse> {
    return this._client.get('/v1/time_off/requests', { query, ...options });
  }
}

export interface TimeOffListAssignmentsParams {
  limit?: string;
  /**
   * The external-facing id of the worker assignment.
   * @pattern ^wrkasn_
   */
  afterId?: string;
  /**
   * The external-facing id of the worker assignment.
   * @pattern ^wrkasn_
   */
  beforeId?: string;
  policyIds?: Array<string>;
  workerIds?: Array<string>;
}

export interface TimeOffListAssignmentsResponse {
  hasMore: boolean;
  /**
   * @minimum -9007199254740991
   * @maximum 9007199254740991
   */
  count: number;
  data: Array<TimeOffListAssignmentsResponse.Data>;
}

export namespace TimeOffListAssignmentsResponse {
  export interface Data {
    /**
     * The external-facing id of the worker assignment.
     * @pattern ^wrkasn_
     */
    id: string;
    /**
     * @pattern ^top_
     */
    policyId: string;
    /**
     * The id of the worker.
     * @pattern ^wrk_
     */
    workerId: string;
    assignedAt: string;
  }
}

export interface TimeOffListBalancesParams {
  limit?: string;
  /**
   * The external-facing id of the worker assignment.
   * @pattern ^wrkasn_
   */
  afterId?: string;
  /**
   * The external-facing id of the worker assignment.
   * @pattern ^wrkasn_
   */
  beforeId?: string;
  policyIds?: Array<string>;
  workerIds?: Array<string>;
  startDate?: string;
  endDate?: string;
}

export interface TimeOffListBalancesResponse {
  hasMore: boolean;
  /**
   * @minimum -9007199254740991
   * @maximum 9007199254740991
   */
  count: number;
  data: Array<TimeOffListBalancesResponse.Data>;
}

export namespace TimeOffListBalancesResponse {
  export interface Data {
    /**
     * The external-facing id of the worker assignment.
     * @pattern ^wrkasn_
     */
    id: string;
    /**
     * @pattern ^top_
     */
    policyId: string;
    legacyWorkerId: string;
    accruedUnlocked: number | 'Infinity' | '-Infinity' | 'NaN';
    accruedLocked: number | 'Infinity' | '-Infinity' | 'NaN';
    used: number | 'Infinity' | '-Infinity' | 'NaN';
    holds: number | 'Infinity' | '-Infinity' | 'NaN';
    available: number | 'Infinity' | '-Infinity' | 'NaN';
  }
}

export interface TimeOffListRequestsParams {
  limit?: string;
  afterId?: string;
  beforeId?: string;
  statuses?: Array<'pending' | 'approved' | 'denied'>;
  policyIds?: Array<string>;
  workerIds?: Array<string>;
  startsOnOrAfter?: string;
  startsBefore?: string;
  endsOnOrAfter?: string;
  endsBefore?: string;
}

export interface TimeOffListRequestsResponse {
  hasMore: boolean;
  /**
   * @minimum -9007199254740991
   * @maximum 9007199254740991
   */
  count: number;
  data: Array<TimeOffListRequestsResponse.Data>;
}

export namespace TimeOffListRequestsResponse {
  export interface Data {
    id: string;
    /**
     * @pattern ^top_
     */
    timeOffPolicyId: string;
    /**
     * The id of the worker.
     * @pattern ^wrk_
     */
    workerId: string;
    status: 'pending' | 'approved' | 'denied';
    startAt: string;
    startRangeType: 'date' | 'datetime';
    endAt: string;
    endRangeType: 'date' | 'datetime';
    reason: string | null;
    createdAt: string;
    requestedMinutes: number | 'Infinity' | '-Infinity' | 'NaN';
    /**
     * The time zone that the worker is requesting time off in.
     */
    timeZone: string | null;
  }
}
TimeOff.Policies = Policies;

export declare namespace TimeOff {
  export {
    type TimeOffListAssignmentsResponse as TimeOffListAssignmentsResponse,
    type TimeOffListBalancesResponse as TimeOffListBalancesResponse,
    type TimeOffListRequestsResponse as TimeOffListRequestsResponse,
    type TimeOffListAssignmentsParams as TimeOffListAssignmentsParams,
    type TimeOffListBalancesParams as TimeOffListBalancesParams,
    type TimeOffListRequestsParams as TimeOffListRequestsParams,
  };

  export {
    Policies as Policies,
    type PolicyListResponse as PolicyListResponse,
    type PolicyGetResponse as PolicyGetResponse,
    type PolicyListParams as PolicyListParams,
  };
}
