// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';
import type * as DeductionsAPI from '../benefits/deductions';
import * as RegularAPI from './regular';
import {
  Regular,
  type PublicCreateRegularPayRateResponse,
  type RegularCreateParams,
  type RegularDeleteParams,
} from './regular';

export class PayRates extends APIResource {
  regular: RegularAPI.Regular = new RegularAPI.Regular(this._client);

  /**
   * List pay rates visible to the API key. Results may be filtered by worker, effective start date, or regular/additional type. US and global worker rates require their corresponding compensation read scopes.
   *
   * @param {PayRateListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PayRateListResponse>} Success
   *
   * @example
   * ```ts
   * const payRate = await client.payRates.list();
   * ```
   */
  list(
    query: PayRateListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PayRateListResponse> {
    return this._client.get('/v1/pay_rates', { query, ...options });
  }

  /**
   * Get a specific pay rate by id. The API key must have the compensation read scope corresponding to the worker.
   *
   * @param {string} id - The tag of the pay rate.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PublicPayRate>}
   *
   * @example
   * ```ts
   * const publicPayRate = await client.payRates.get('pyr_1234');
   * ```
   */
  get(id: string, options?: RequestOptions): APIPromise<PublicPayRate> {
    return this._client.get(__scalarPath`/v1/pay_rates/${id}`, options);
  }
}

/**
 * A regular or additional pay rate assigned to a worker.
 */
export interface PublicPayRate {
  /**
   * The pay rate id.
   * @pattern ^pyr_
   */
  id: string;
  /**
   * Basic identifying information for a worker associated with another resource.
   */
  worker: DeductionsAPI.PublicWorkerReference;
  /**
   * Whether the rate is the worker's regular base compensation or an additional rate such as a bonus, commission, or stipend.
   */
  type: PublicPayRateType;
  /**
   * The period represented by the pay rate amount.
   */
  per: PublicPayRatePer;
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  currency:
    | 'USD'
    | 'AUD'
    | 'BGN'
    | 'BRL'
    | 'CAD'
    | 'CHF'
    | 'CZK'
    | 'DKK'
    | 'EUR'
    | 'GBP'
    | 'HKD'
    | 'HUF'
    | 'IDR'
    | 'INR'
    | 'JPY'
    | 'MYR'
    | 'NOK'
    | 'NZD'
    | 'CNY'
    | 'PLN'
    | 'RON'
    | 'TRY'
    | 'SEK'
    | 'SGD'
    | 'AED'
    | 'ARS'
    | 'BDT'
    | 'BWP'
    | 'CLP'
    | 'COP'
    | 'CRC'
    | 'EGP'
    | 'FJD'
    | 'GEL'
    | 'GHS'
    | 'ILS'
    | 'KES'
    | 'KRW'
    | 'LKR'
    | 'MAD'
    | 'MXN'
    | 'NPR'
    | 'PHP'
    | 'PKR'
    | 'THB'
    | 'UAH'
    | 'UGX'
    | 'UYU'
    | 'VND'
    | 'ZAR'
    | 'ZMW'
    | 'TND'
    | 'NGN'
    | 'RSD'
    | 'TWD'
    | 'GTQ'
    | 'HNL'
    | 'DOP'
    | 'SAR'
    | 'XAF'
    | 'PEN';
  /**
   * The server-formatted pay rate, including its period.
   */
  display: string;
  /**
   * The first date on which the rate applies. Additional rates may have no start date.
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  effectiveStartDate: string | null;
  /**
   * The first date on which the rate no longer applies, or null when it is open-ended.
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  effectiveEndDate: string | null;
  /**
   * A human-readable label for the pay rate, when one is configured.
   */
  description: string | null;
  /**
   * The custom earning code attached to an additional pay rate, or null when none is set.
   */
  earningCode: PublicPayRate.EarningCode | null;
}

export namespace PublicPayRate {
  export interface EarningCode {
    /**
     * The custom earning code id.
     * @pattern ^erc_
     */
    id: string;
    /**
     * The display name of the custom earning code.
     */
    name: string;
    /**
     * The underlying earning type that determines payroll and tax treatment.
     */
    type:
      | 'hourly'
      | 'salaried'
      | 'overtime'
      | 'double_overtime'
      | 'paid_holiday'
      | 'pto'
      | 'sick'
      | 'commission'
      | 'bonus'
      | 'severance'
      | 'non_hourly_regular'
      | 'fixed'
      | 'group_term_life'
      | 'other_imputed'
      | '2_percent_shareholder_benefits'
      | 'paycheck_tips';
  }
}

/**
 * Whether the rate is the worker's regular base compensation or an additional rate such as a bonus, commission, or stipend.
 */
export type PublicPayRateType = 'regular' | 'additional';

/**
 * The period represented by the pay rate amount.
 */
export type PublicPayRatePer = 'year' | 'month' | 'week' | 'hour';

export interface PayRateListParams {
  limit?: string;
  /**
   * The tag of the pay rate.
   * @pattern ^pyr_
   */
  afterId?: string;
  /**
   * The tag of the pay rate.
   * @pattern ^pyr_
   */
  beforeId?: string;
  /**
   * Only return pay rates assigned to this worker.
   * @pattern ^wrk_
   */
  workerId?: string;
  /**
   * Only return pay rates whose effective start date is on or after this date.
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  effectiveOnOrAfter?: string;
  /**
   * Only return pay rates whose effective start date is before this date.
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  effectiveBefore?: string;
  /**
   * Only return regular or additional pay rates of this type.
   */
  type?: PublicPayRateType;
}

export interface PayRateListResponse {
  hasMore: boolean;
  /**
   * @minimum -9007199254740991
   * @maximum 9007199254740991
   */
  count: number;
  data: Array<PublicPayRate>;
}
PayRates.Regular = Regular;

export declare namespace PayRates {
  export {
    type PublicPayRate as PublicPayRate,
    type PublicPayRateType as PublicPayRateType,
    type PublicPayRatePer as PublicPayRatePer,
    type PayRateListResponse as PayRateListResponse,
    type PayRateListParams as PayRateListParams,
  };

  export {
    Regular as Regular,
    type PublicCreateRegularPayRateResponse as PublicCreateRegularPayRateResponse,
    type RegularCreateParams as RegularCreateParams,
    type RegularDeleteParams as RegularDeleteParams,
  };
}
