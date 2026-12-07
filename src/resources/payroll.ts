// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';
import { path as __scalarPath } from '../internal/utils/path';

export class Payroll extends APIResource {
  /**
   * List payroll summaries newest first with stable cursor ordering. Every amount in totals is expressed in fundingCurrency, the currency the employer uses to fund the payroll. Line-derived categories are converted and rounded per paycheck before aggregation, while netPay remains provider-authoritative. Payroll type visibility follows the API key permissions. All lifecycle statuses are included unless statuses are provided.
   *
   * @param {PayrollListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PublicPayrollList>}
   *
   * @example
   * ```ts
   * const publicPayrollList = await client.payroll.list();
   * ```
   */
  list(
    query: PayrollListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PublicPayrollList> {
    return this._client.get('/v1/payrolls', { query, ...options });
  }

  /**
   * Get a payroll by id. Every amount in totals is expressed in fundingCurrency, the currency the employer uses to fund the payroll. Line-derived categories are converted and rounded per paycheck before aggregation, while netPay remains provider-authoritative. Missing, foreign, unauthorized, or unavailable payrolls return 404.
   *
   * @param {string} id - The payroll ID.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PublicPayrollDetail>}
   *
   * @example
   * ```ts
   * const publicPayrollDetail = await client.payroll.get('pay_1234');
   * ```
   */
  get(id: string, options?: RequestOptions): APIPromise<PublicPayrollDetail> {
    return this._client.get(__scalarPath`/v1/payrolls/${id}`, options);
  }

  /**
   * List per-worker paycheck summaries newest first with stable cursor ordering. By default, the response includes every worker type visible to the API key, including US W-2 employees, US 1099 contractors, and global contractors; use workerTypes to narrow the results. Payroll type visibility follows the API key permissions. All lifecycle statuses are included unless statuses are provided.
   *
   * @param {PayrollListPaychecksParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PublicPaycheckList>}
   *
   * @example
   * ```ts
   * const publicPaycheckList = await client.payroll.listPaychecks();
   * ```
   */
  listPaychecks(
    query: PayrollListPaychecksParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PublicPaycheckList> {
    return this._client.get('/v1/paychecks', { query, ...options });
  }

  /**
   * Get a paycheck by id. All worker types use the same paycheck schema. Categories that do not apply to a worker are represented by zero-valued totals and empty line-item arrays. For example, a US 1099 contractor with no applicable payroll taxes returns zero `workerTaxes` and `employerTaxes` totals and an empty `taxes` array. Missing, foreign, unauthorized, or unavailable paychecks return 404.
   *
   * @param {string} id - The paycheck ID.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PublicPaycheckDetail>}
   *
   * @example
   * ```ts
   * const publicPaycheckDetail = await client.payroll.getPaycheck('pyc_1234');
   * ```
   */
  getPaycheck(id: string, options?: RequestOptions): APIPromise<PublicPaycheckDetail> {
    return this._client.get(__scalarPath`/v1/paychecks/${id}`, options);
  }
}

/**
 * A cursor-paginated page of payroll summaries.
 */
export interface PublicPayrollList {
  hasMore: boolean;
  /**
   * @minimum -9007199254740991
   * @maximum 9007199254740991
   */
  count: number;
  data: unknown;
}

/**
 * A payroll run with funding and lifecycle details. Every amount in totals is expressed in fundingCurrency; line-derived categories are converted and rounded per paycheck before aggregation, while netPay remains provider-authoritative.
 */
export interface PublicPayrollDetail {
  /**
   * The tag of the payroll.
   * @pattern ^pay_
   */
  id: string;
  /**
   * Whether this payroll is calculated through US or global payroll.
   */
  type: PublicPayrollType;
  /**
   * The business purpose of this payroll.
   */
  subtype: PublicPayrollSubtype;
  /**
   * The current processing status of this payroll.
   */
  status: PublicPayrollStatus;
  /**
   * The currency the employer uses to fund the payroll. Every amount in totals uses this currency.
   */
  fundingCurrency: PublicPayrollCurrency;
  /**
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  payday: string;
  /**
   * The inclusive work period covered by this payroll.
   */
  payPeriod: PublicPayPeriod;
  /**
   * The cadence at which workers are paid.
   */
  payFrequency: PublicPayFrequency | null;
  description: string | null;
  approvalDeadline: string | null;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  paycheckCount: number;
  /**
   * Employer-facing payroll totals and the provider-reported cash requirement.
   */
  totals: PublicPayrollDetailTotals;
  /**
   * How the employer funds this payroll.
   */
  fundingMethod: PublicPayrollFundingMethod;
  reopenDeadline: string | null;
  /**
   * Approval timing for this payroll.
   */
  timeline: PublicPayrollTimeline;
}

/**
 * A cursor-paginated page of paycheck summaries.
 */
export interface PublicPaycheckList {
  hasMore: boolean;
  /**
   * @minimum -9007199254740991
   * @maximum 9007199254740991
   */
  count: number;
  data: unknown;
}

/**
 * A paycheck with currency-specific calculation lines, totals grouped by currency, and authoritative parent-payroll funding-currency totals. Source currencies for expenses, benefits, or other inputs are outside this payroll-calculation resource.
 */
export interface PublicPaycheckDetail {
  /**
   * The tag of the paycheck.
   * @pattern ^pyc_
   */
  id: string;
  /**
   * The payroll containing this paycheck.
   */
  payroll: PublicPaycheckPayroll;
  /**
   * The worker and classification associated with this paycheck.
   */
  worker: PublicPaycheckWorker;
  /**
   * The paycheck's current processing status.
   */
  status: PublicPaycheckStatus;
  /**
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  payday: string;
  /**
   * How this paycheck is intended to be delivered.
   */
  paymentMethod: PublicPaycheckPaymentMethod;
  /**
   * Category totals grouped by calculation currency and converted to payroll funding currency.
   */
  totals: PublicPaycheckDetailTotals;
  /**
   * Employee YTD amounts for the selected US W-2 paystub. Groups with a nonzero current or YTD amount are included, including historical-only groups with no amount on this paycheck.
   */
  yearToDate: PublicPaycheckDetail.YearToDate | null;
  description: string | null;
  exchangeRates: unknown;
  /**
   * @minimum 0
   */
  reportedHours: number | null;
  earnings: unknown;
  reimbursements: unknown;
  deductions: unknown;
  benefits: unknown;
  taxes: unknown;
}

export namespace PublicPaycheckDetail {
  export interface YearToDate {
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    asOfDate: string;
    /**
     * Provider-reported employee YTD category totals, in signed USD cents.
     */
    totals: YearToDate.Totals;
    earnings: unknown;
    taxes: unknown;
    benefits: unknown;
    reimbursements: unknown;
    deductions: unknown;
  }

  export namespace YearToDate {
    export interface Totals {
      /**
       * Gross earnings year-to-date for the selected paystub.
       */
      grossPay: Totals.GrossPay;
      /**
       * Net pay year-to-date for the selected paystub.
       */
      netPay: Totals.NetPay;
      /**
       * Employee taxes withheld year-to-date for the selected paystub.
       */
      workerTaxes: Totals.WorkerTaxes;
      /**
       * Employee benefit contributions year-to-date for the selected paystub.
       */
      workerBenefitContributions: Totals.WorkerBenefitContributions;
      /**
       * Reimbursements year-to-date for the selected paystub.
       */
      reimbursements: Totals.Reimbursements;
      /**
       * Post-tax deductions year-to-date for the selected paystub.
       */
      postTaxDeductions: Totals.PostTaxDeductions;
    }

    export namespace Totals {
      export interface GrossPay {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum -9007199254740991
         * @maximum 9007199254740991
         */
        amount: number;
        /**
         * The ISO 4217 currency of this amount.
         */
        currency: PublicPayrollCurrency;
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface NetPay {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum -9007199254740991
         * @maximum 9007199254740991
         */
        amount: number;
        /**
         * The ISO 4217 currency of this amount.
         */
        currency: PublicPayrollCurrency;
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface WorkerTaxes {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum -9007199254740991
         * @maximum 9007199254740991
         */
        amount: number;
        /**
         * The ISO 4217 currency of this amount.
         */
        currency: PublicPayrollCurrency;
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface WorkerBenefitContributions {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum -9007199254740991
         * @maximum 9007199254740991
         */
        amount: number;
        /**
         * The ISO 4217 currency of this amount.
         */
        currency: PublicPayrollCurrency;
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface Reimbursements {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum -9007199254740991
         * @maximum 9007199254740991
         */
        amount: number;
        /**
         * The ISO 4217 currency of this amount.
         */
        currency: PublicPayrollCurrency;
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface PostTaxDeductions {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum -9007199254740991
         * @maximum 9007199254740991
         */
        amount: number;
        /**
         * The ISO 4217 currency of this amount.
         */
        currency: PublicPayrollCurrency;
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }
    }
  }
}

/**
 * A compact payroll run with employer-facing totals expressed in fundingCurrency, the currency used to fund the payroll.
 */
export interface PublicPayrollSummary {
  /**
   * The tag of the payroll.
   * @pattern ^pay_
   */
  id: string;
  /**
   * Whether this payroll is calculated through US or global payroll.
   */
  type: PublicPayrollType;
  /**
   * The business purpose of this payroll.
   */
  subtype: PublicPayrollSubtype;
  /**
   * The current processing status of this payroll.
   */
  status: PublicPayrollStatus;
  /**
   * The currency the employer uses to fund the payroll. Every amount in totals uses this currency.
   */
  fundingCurrency: PublicPayrollCurrency;
  /**
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  payday: string;
  /**
   * The inclusive work period covered by this payroll.
   */
  payPeriod: PublicPayPeriod;
  /**
   * The cadence at which workers are paid.
   */
  payFrequency: PublicPayFrequency | null;
  description: string | null;
  approvalDeadline: string | null;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  paycheckCount: number;
  /**
   * Employer-facing payroll totals expressed in fundingCurrency.
   */
  totals: PublicFundingPayrollTotals;
}

/**
 * Whether the payroll or paycheck is calculated through US or global payroll.
 */
export type PublicPayrollType = 'us' | 'global';

/**
 * The purpose or processing category of the payroll run.
 */
export type PublicPayrollSubtype =
  | 'regular'
  | 'off_cycle'
  | 'bonus'
  | 'invoice'
  | 'contractor'
  | 'dismissal'
  | 'reimbursement'
  | 'manual'
  | 'balancing'
  | 'amendment';

/**
 * The current public lifecycle status of a payroll.
 */
export type PublicPayrollStatus =
  | 'preparing'
  | 'draft'
  | 'approving'
  | 'pending'
  | 'processing'
  | 'partially_paid'
  | 'processed'
  | 'failed'
  | 'voided';

/**
 * An ISO 4217 currency supported by payroll read resources.
 */
export type PublicPayrollCurrency =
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
  | 'PEN'
  | 'BOB';

/**
 * The inclusive calendar boundaries of a payroll reporting period.
 */
export interface PublicPayPeriod {
  /**
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  startDate: string;
  /**
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  endDate: string;
}

/**
 * The cadence at which workers are paid.
 */
export type PublicPayFrequency = 'weekly' | 'biweekly' | 'monthly' | 'semimonthly' | 'quarterly' | 'annually';

/**
 * Payroll category totals and provider-authoritative funding requirement.
 */
export interface PublicPayrollDetailTotals {
  /**
   * The provider-reported amount the employer must fund for the payroll, when available.
   */
  cashRequirement: PublicPayrollDetailTotals.CashRequirement | null;
  /**
   * Gross earnings before worker taxes, deductions, and benefit contributions. Reimbursements are reported separately.
   */
  grossPay: PublicCurrencyMoneyAmount;
  /**
   * The provider-calculated amount to send for workers: gross pay plus reimbursements, less worker taxes, deductions, and benefit contributions. It excludes payment execution fees and may differ from recomputed totals because of provider and FX rounding. Null when any paycheck net pay is not yet known.
   */
  netPay: PublicPayrollDetailTotals.NetPay | null;
  /**
   * Amounts reimbursed to workers in addition to gross pay. Reimbursements increase net pay and employer cost.
   */
  reimbursements: PublicCurrencyMoneyAmount1;
  /**
   * Payroll taxes withheld from worker pay, reducing net pay.
   */
  workerTaxes: PublicPayrollDetailTotals.WorkerTaxes;
  /**
   * Payroll taxes paid by the employer in addition to gross pay.
   */
  employerTaxes: PublicPayrollDetailTotals.EmployerTaxes;
  /**
   * Non-benefit amounts deducted from worker pay before taxes, reducing taxable pay and net pay.
   */
  preTaxDeductions: PublicCurrencyMoneyAmount2;
  /**
   * Non-benefit amounts deducted from worker pay after taxes, reducing net pay.
   */
  postTaxDeductions: PublicCurrencyMoneyAmount3;
  /**
   * Amounts workers pay toward benefits, deducted from their pay.
   */
  workerBenefitContributions: PublicCurrencyMoneyAmount4;
  /**
   * Amounts the employer pays toward worker benefits in addition to gross pay.
   */
  employerBenefitContributions: PublicCurrencyMoneyAmount5;
  /**
   * Banking and transaction fees paid by the employer to fund and pay the payroll.
   */
  transactionFees: PublicCurrencyMoneyAmount6;
  /**
   * The employer's total payroll cost: gross pay, reimbursements, employer taxes, employer benefit contributions, and transaction fees.
   */
  totalCost: PublicPayrollDetailTotals.TotalCost;
}

export namespace PublicPayrollDetailTotals {
  export interface CashRequirement {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }

  export interface NetPay {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }

  export interface WorkerTaxes {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }

  export interface EmployerTaxes {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }

  export interface TotalCost {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }
}

/**
 * How the company funds the payroll.
 */
export type PublicPayrollFundingMethod = 'ach' | 'wire';

/**
 * The approval timestamp for a payroll.
 */
export interface PublicPayrollTimeline {
  approvedAt: string | null;
}

/**
 * A compact per-worker paycheck within a payroll.
 */
export interface PublicPaycheckSummary {
  /**
   * The tag of the paycheck.
   * @pattern ^pyc_
   */
  id: string;
  /**
   * The payroll containing this paycheck.
   */
  payroll: PublicPaycheckPayroll;
  /**
   * The worker and classification associated with this paycheck.
   */
  worker: PublicPaycheckWorker;
  /**
   * The paycheck's current processing status.
   */
  status: PublicPaycheckStatus;
  /**
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  payday: string;
  /**
   * How this paycheck is intended to be delivered.
   */
  paymentMethod: PublicPaycheckPaymentMethod;
  /**
   * Net pay grouped by calculation currency and converted to payroll funding currency.
   */
  totals: PublicPaycheckSummaryTotals;
}

/**
 * The parent payroll context for a paycheck.
 */
export interface PublicPaycheckPayroll {
  /**
   * The tag of the payroll.
   * @pattern ^pay_
   */
  id: string;
  /**
   * Whether this paycheck is calculated through US or global payroll.
   */
  type: PublicPayrollType;
  /**
   * The business purpose of the payroll containing this paycheck.
   */
  subtype: PublicPayrollSubtype;
  /**
   * The current status of the parent payroll.
   */
  status: PublicPayrollStatus;
  /**
   * The currency the employer uses to fund the parent payroll.
   */
  fundingCurrency: PublicPayrollCurrency;
  /**
   * The work period covered by the parent payroll.
   */
  payPeriod: PublicPayPeriod;
  /**
   * The cadence at which workers are paid.
   */
  payFrequency: PublicPayFrequency | null;
}

/**
 * The worker identity and historical classification associated with a paycheck.
 */
export interface PublicPaycheckWorker {
  /**
   * The worker id.
   * @pattern ^wrk_
   */
  id: string;
  /**
   * The worker first name.
   */
  firstName: string;
  /**
   * The worker last name.
   */
  lastName: string;
  displayName: string;
  workerType: 'us_w2' | 'us_1099' | 'global_contractor' | 'eor_employee';
}

/**
 * The current public lifecycle status of a paycheck.
 */
export type PublicPaycheckStatus =
  | 'draft'
  | 'pending'
  | 'processing'
  | 'debited'
  | 'credited'
  | 'partially_paid'
  | 'processed'
  | 'failed'
  | 'voided';

/**
 * The payroll instruction for provider direct deposit or employer-managed manual payment. This does not confirm payout execution.
 */
export type PublicPaycheckPaymentMethod = 'direct_deposit' | 'manual';

/**
 * Detailed paycheck totals in calculation and payroll funding currencies.
 */
export interface PublicPaycheckDetailTotals {
  byCurrency: unknown;
  /**
   * Authoritative category totals in the parent payroll funding currency. Each category is subtotaled by calculation currency, converted once, rounded to funding-currency minor units, and then summed.
   */
  inFundingCurrency: PublicPaycheckCurrencyTotals;
}

/**
 * A directed exchange rate where a fromCurrency major-unit amount multiplied by rate equals its toCurrency equivalent.
 */
export interface PublicExchangeRate {
  /**
   * The currency being converted.
   */
  fromCurrency: PublicPayrollCurrency;
  /**
   * The parent payroll's funding currency.
   */
  toCurrency: PublicPayrollCurrency;
  /**
   * The multiplier used to convert a major-unit amount from fromCurrency into its toCurrency equivalent.
   * @pattern ^(?=.*[1-9])(?:0|[1-9]\d{0,17})(?:\.\d{1,18})?$
   */
  rate: PublicExchangeRateValue;
}

/**
 * One earning calculation line. Lines have no durable public identity.
 */
export interface PublicPaycheckEarning {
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
  /**
   * Public workplace identifier
   * @pattern ^wkp_
   */
  workplaceId: string | null;
  /**
   * The gross earnings attributed to this line in the amount's currency. A negative line is a clawback.
   */
  amount: PublicPaycheckEarning.Amount;
  /**
   * @minimum 0
   */
  hours: number | null;
  /**
   * A non-negative major-unit hourly rate. The earning amount remains authoritative.
   */
  hourlyRate: PublicHourlyRate | null;
  /**
   * The effective compensation rate captured when the earning was saved, before proration.
   */
  sourceRate: PublicPaycheckEarning.SourceRate | null;
  description: string | null;
  /**
   * A reference to a custom earning code.
   */
  earningCode: PublicPaycheckEarning.EarningCode | null;
}

export namespace PublicPaycheckEarning {
  export interface Amount {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The ISO 4217 currency of this amount.
     */
    currency: PublicPayrollCurrency;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }

  export interface SourceRate {
    /**
     * The compensation rate amount before pay-period proration.
     */
    amount: PublicPayrollMoneyAmount;
    basis: 'yearly' | 'monthly' | 'weekly' | 'hourly';
  }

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
 * One reimbursement calculation line. Lines have no durable public identity.
 */
export interface PublicPaycheckReimbursement {
  /**
   * The amount reimbursed to the worker on this paycheck in the amount's currency. It may differ from the currency of the original expense.
   */
  amount: PublicPayrollMoneyAmount1;
  description: string | null;
}

/**
 * One non-benefit deduction calculation line. Lines have no durable public identity.
 */
export interface PublicPaycheckDeduction {
  /**
   * Whether this deduction is applied before or after taxes.
   */
  taxTreatment: PublicPaycheckDeductionTaxTreatment;
  /**
   * The amount deducted from the worker's pay on this line in the amount's currency.
   */
  amount: PublicPayrollMoneyAmount2;
  description: string | null;
}

/**
 * One benefit contribution calculation line. Lines have no durable public identity.
 */
export interface PublicPaycheckBenefit {
  name: string;
  /**
   * The version-group tag of a payroll benefit deduction. Stable across edits.
   * @pattern ^pbdg_
   */
  benefitDeductionId: string | null;
  category:
    | 'health'
    | 'retirement'
    | 'health_savings'
    | 'commuter'
    | 'voluntary'
    | 'post_tax'
    | 'other'
    | null;
  type:
    | 'medical'
    | 'dental'
    | 'vision'
    | 'life'
    | 'short_term_disability'
    | 'long_term_disability'
    | '401k'
    | 'roth_401k'
    | '403b'
    | 'roth_403b'
    | '457'
    | 'roth_457'
    | 'hsa'
    | 'fsa_medical'
    | 'fsa_dependent_care'
    | 'transit'
    | 'parking'
    | 'accident'
    | 'cancer'
    | 'critical_illness'
    | 'hospital'
    | 'medical_other'
    | 'simple_ira'
    | 'roth_simple_ira'
    | 'nqdc'
    | 'nontaxable_fringe'
    | 'pucc'
    | 'voluntary'
    | 'post_tax'
    | 'other'
    | 'voluntary_life'
    | 'miscellaneous'
    | 'retirement_loan_repayment'
    | null;
  /**
   * The amount the worker pays toward this benefit on the paycheck in the amount's currency.
   */
  workerContribution: PublicPayrollMoneyAmount3;
  /**
   * The amount the employer pays toward this benefit on the paycheck in the amount's currency.
   */
  employerContribution: PublicPayrollMoneyAmount4;
}

/**
 * One tax calculation line. Lines have no durable public identity.
 */
export interface PublicPaycheckTax {
  /**
   * The party responsible for this tax amount.
   */
  payer: PublicTaxPayer;
  /**
   * The tax amount attributed to the party identified by payer, expressed in the amount's currency. A negative amount is a tax refund on a correction.
   */
  amount: PublicPaycheckTax.Amount;
  description: string | null;
}

export namespace PublicPaycheckTax {
  export interface Amount {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The ISO 4217 currency of this amount.
     */
    currency: PublicPayrollCurrency;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }
}

/**
 * Payroll totals expressed in the parent payroll funding currency. Line-derived categories are subtotaled per paycheck in calculation currency, converted once per category, rounded to funding-currency minor units, and then summed. Net pay remains provider-authoritative.
 */
export interface PublicFundingPayrollTotals {
  /**
   * Gross earnings before worker taxes, deductions, and benefit contributions. Reimbursements are reported separately.
   */
  grossPay: PublicCurrencyMoneyAmount;
  /**
   * The provider-calculated amount to send for workers: gross pay plus reimbursements, less worker taxes, deductions, and benefit contributions. It excludes payment execution fees and may differ from recomputed totals because of provider and FX rounding. Null when any paycheck net pay is not yet known.
   */
  netPay: PublicFundingPayrollTotals.NetPay | null;
  /**
   * Amounts reimbursed to workers in addition to gross pay. Reimbursements increase net pay and employer cost.
   */
  reimbursements: PublicCurrencyMoneyAmount1;
  /**
   * Payroll taxes withheld from worker pay, reducing net pay.
   */
  workerTaxes: PublicFundingPayrollTotals.WorkerTaxes;
  /**
   * Payroll taxes paid by the employer in addition to gross pay.
   */
  employerTaxes: PublicFundingPayrollTotals.EmployerTaxes;
  /**
   * Non-benefit amounts deducted from worker pay before taxes, reducing taxable pay and net pay.
   */
  preTaxDeductions: PublicCurrencyMoneyAmount2;
  /**
   * Non-benefit amounts deducted from worker pay after taxes, reducing net pay.
   */
  postTaxDeductions: PublicCurrencyMoneyAmount3;
  /**
   * Amounts workers pay toward benefits, deducted from their pay.
   */
  workerBenefitContributions: PublicCurrencyMoneyAmount4;
  /**
   * Amounts the employer pays toward worker benefits in addition to gross pay.
   */
  employerBenefitContributions: PublicCurrencyMoneyAmount5;
  /**
   * Banking and transaction fees paid by the employer to fund and pay the payroll.
   */
  transactionFees: PublicCurrencyMoneyAmount6;
  /**
   * The employer's total payroll cost: gross pay, reimbursements, employer taxes, employer benefit contributions, and transaction fees.
   */
  totalCost: PublicFundingPayrollTotals.TotalCost;
}

export namespace PublicFundingPayrollTotals {
  export interface NetPay {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }

  export interface WorkerTaxes {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }

  export interface EmployerTaxes {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }

  export interface TotalCost {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }
}

/**
 * Amounts the worker pays toward benefits, deducted from their pay.
 */
export interface PublicCurrencyMoneyAmount11 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Gross earnings before worker taxes, deductions, and benefit contributions. Reimbursements are reported separately.
 */
export interface PublicCurrencyMoneyAmount {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Amounts reimbursed to workers in addition to gross pay. Reimbursements increase net pay and employer cost.
 */
export interface PublicCurrencyMoneyAmount1 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Non-benefit amounts deducted from worker pay before taxes, reducing taxable pay and net pay.
 */
export interface PublicCurrencyMoneyAmount2 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Non-benefit amounts deducted from worker pay after taxes, reducing net pay.
 */
export interface PublicCurrencyMoneyAmount3 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Amounts workers pay toward benefits, deducted from their pay.
 */
export interface PublicCurrencyMoneyAmount4 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Amounts the employer pays toward worker benefits in addition to gross pay.
 */
export interface PublicCurrencyMoneyAmount5 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Banking and transaction fees paid by the employer to fund and pay the payroll.
 */
export interface PublicCurrencyMoneyAmount6 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Gross earnings before worker taxes, deductions, and benefit contributions. Reimbursements are reported separately.
 */
export interface PublicCurrencyMoneyAmount7 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Amounts reimbursed to the worker in addition to gross pay. Reimbursements increase net pay and employer cost.
 */
export interface PublicCurrencyMoneyAmount8 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Non-benefit amounts deducted from the worker's pay before taxes, reducing taxable pay and net pay.
 */
export interface PublicCurrencyMoneyAmount9 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Non-benefit amounts deducted from the worker's pay after taxes, reducing net pay.
 */
export interface PublicCurrencyMoneyAmount10 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Compact paycheck totals in calculation and payroll funding currencies.
 */
export interface PublicPaycheckSummaryTotals {
  byCurrency: unknown;
  /**
   * Authoritative totals converted to the parent payroll funding currency after per-currency subtotaling and rounding.
   */
  inFundingCurrency: PublicPaycheckSummaryCurrencyTotals;
}

/**
 * Paycheck category totals in one currency. Every category is present, including zero-valued categories; netPay is null until known.
 */
export interface PublicPaycheckCurrencyTotals {
  /**
   * The currency shared by every amount in this totals object.
   */
  currency: PublicPayrollCurrency;
  /**
   * Gross earnings before worker taxes, deductions, and benefit contributions. Reimbursements are reported separately.
   */
  grossPay: PublicCurrencyMoneyAmount7;
  /**
   * Calculated net pay after reimbursements, worker taxes, deductions, and benefit contributions. It excludes payment execution fees and may differ from the amount the worker ultimately receives. Null in both calculation and funding currencies until net pay is known in both.
   */
  netPay: PublicPaycheckCurrencyTotals.NetPay | null;
  /**
   * Amounts reimbursed to the worker in addition to gross pay. Reimbursements increase net pay and employer cost.
   */
  reimbursements: PublicCurrencyMoneyAmount8;
  /**
   * Payroll taxes withheld from the worker's pay, reducing net pay.
   */
  workerTaxes: PublicPaycheckCurrencyTotals.WorkerTaxes;
  /**
   * Payroll taxes paid by the employer in addition to gross pay.
   */
  employerTaxes: PublicPaycheckCurrencyTotals.EmployerTaxes;
  /**
   * Non-benefit amounts deducted from the worker's pay before taxes, reducing taxable pay and net pay.
   */
  preTaxDeductions: PublicCurrencyMoneyAmount9;
  /**
   * Non-benefit amounts deducted from the worker's pay after taxes, reducing net pay.
   */
  postTaxDeductions: PublicCurrencyMoneyAmount10;
  /**
   * Amounts the worker pays toward benefits, deducted from their pay.
   */
  workerBenefitContributions: PublicCurrencyMoneyAmount11;
  /**
   * Amounts the employer pays toward the worker's benefits in addition to gross pay.
   */
  employerBenefitContributions: PublicCurrencyMoneyAmount12;
}

export namespace PublicPaycheckCurrencyTotals {
  export interface NetPay {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }

  export interface WorkerTaxes {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }

  export interface EmployerTaxes {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }
}

/**
 * A positive base-10 decimal string with up to 18 integer and 18 fractional digits. Scientific notation is not accepted.
 */
export type PublicExchangeRateValue = string;

/**
 * An amount in ISO currency minor units with a server-formatted display value.
 */
export interface PublicPayrollMoneyAmount {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The ISO 4217 currency of this amount.
   */
  currency: PublicPayrollCurrency;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * A non-negative major-unit hourly rate. The earning amount remains authoritative.
 */
export interface PublicHourlyRate {
  /**
   * The exact hourly rate in major currency units. This is a decimal string because rates may carry sub-minor-unit precision.
   * @pattern ^(?:0|[1-9]\d{0,17})(?:\.\d{1,18})?$
   */
  amount: PublicHourlyRateAmount;
  /**
   * The currency of the hourly rate.
   */
  currency: PublicPayrollCurrency;
  per: 'hour';
}

/**
 * The amount reimbursed to the worker on this paycheck in the amount's currency. It may differ from the currency of the original expense.
 */
export interface PublicPayrollMoneyAmount1 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The ISO 4217 currency of this amount.
   */
  currency: PublicPayrollCurrency;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * Whether the deduction is applied before or after taxes.
 */
export type PublicPaycheckDeductionTaxTreatment = 'pre_tax' | 'post_tax';

/**
 * The amount deducted from the worker's pay on this line in the amount's currency.
 */
export interface PublicPayrollMoneyAmount2 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The ISO 4217 currency of this amount.
   */
  currency: PublicPayrollCurrency;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * The amount the worker pays toward this benefit on the paycheck in the amount's currency.
 */
export interface PublicPayrollMoneyAmount3 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The ISO 4217 currency of this amount.
   */
  currency: PublicPayrollCurrency;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * The amount the employer pays toward this benefit on the paycheck in the amount's currency.
 */
export interface PublicPayrollMoneyAmount4 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The ISO 4217 currency of this amount.
   */
  currency: PublicPayrollCurrency;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * The party responsible for the tax.
 */
export type PublicTaxPayer = 'worker' | 'employer';

/**
 * Compact paycheck totals in one calculation currency.
 */
export interface PublicPaycheckSummaryCurrencyTotals {
  /**
   * The currency shared by every amount in this totals object.
   */
  currency: PublicPayrollCurrency;
  /**
   * Calculated net pay after reimbursements, worker taxes, deductions, and benefit contributions. It excludes payment execution fees and may differ from the amount the worker ultimately receives. Null in both calculation and funding currencies until net pay is known in both.
   */
  netPay: PublicPaycheckSummaryCurrencyTotals.NetPay | null;
}

export namespace PublicPaycheckSummaryCurrencyTotals {
  export interface NetPay {
    /**
     * minor units — cents, e.g. 2345 for $23.45
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    amount: number;
    /**
     * The server-formatted display string for the amount in its currency.
     */
    display: string;
  }
}

/**
 * Amounts the employer pays toward the worker's benefits in addition to gross pay.
 */
export interface PublicCurrencyMoneyAmount12 {
  /**
   * minor units — cents, e.g. 2345 for $23.45
   * @minimum 0
   * @maximum 9007199254740991
   */
  amount: number;
  /**
   * The server-formatted display string for the amount in its currency.
   */
  display: string;
}

/**
 * A non-negative base-10 decimal string with up to 18 integer and 18 fractional digits. Scientific notation is not accepted.
 */
export type PublicHourlyRateAmount = string;

export interface PayrollListParams {
  /**
   * The maximum number of payrolls to return, from 1 to 50.
   */
  limit?: string;
  /**
   * Return payrolls after this payroll ID in the stable cursor order. Cannot be used with beforeId.
   * @pattern ^pay_
   */
  afterId?: string;
  /**
   * Return payrolls before this payroll ID in the stable cursor order. Cannot be used with afterId.
   * @pattern ^pay_
   */
  beforeId?: string;
  /**
   * Payroll calculation types to include.
   */
  types?: Array<PublicPayrollType>;
  /**
   * Payroll subtypes to include.
   */
  subtypes?: Array<PublicPayrollSubtype>;
  /**
   * Lifecycle statuses to include. Omit to include every status.
   */
  statuses?: Array<PublicPayrollStatus>;
  /**
   * Pay cadences to include.
   */
  payFrequencies?: Array<PublicPayFrequency>;
  /**
   * Inclusive start of the half-open payday range.
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  paydayOnOrAfter?: string;
  /**
   * Exclusive end of the half-open payday range.
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  paydayBefore?: string;
  /**
   * Inclusive start of the half-open pay-period-end range.
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  payPeriodEndOnOrAfter?: string;
  /**
   * Exclusive end of the half-open pay-period-end range.
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  payPeriodEndBefore?: string;
}

export interface PayrollListPaychecksParams {
  /**
   * The maximum number of paychecks to return, from 1 to 50.
   */
  limit?: string;
  /**
   * Return paychecks after this paycheck ID in the stable cursor order. Cannot be used with beforeId.
   * @pattern ^pyc_
   */
  afterId?: string;
  /**
   * Return paychecks before this paycheck ID in the stable cursor order. Cannot be used with afterId.
   * @pattern ^pyc_
   */
  beforeId?: string;
  /**
   * Payrolls whose paychecks should be included.
   */
  payrollIds?: Array<string>;
  /**
   * Workers whose paychecks should be included.
   */
  workerIds?: Array<string>;
  /**
   * Worker classifications in effect for the paycheck to include. Omit to include every worker type visible to the API key.
   */
  workerTypes?: Array<'us_w2' | 'us_1099' | 'global_contractor' | 'eor_employee'>;
  /**
   * Payroll calculation types to include, subject to the API key permissions.
   */
  payrollTypes?: Array<PublicPayrollType>;
  /**
   * Lifecycle statuses to include. Omit to include every status.
   */
  statuses?: Array<PublicPaycheckStatus>;
  /**
   * Payment methods to include.
   */
  paymentMethods?: Array<PublicPaycheckPaymentMethod>;
  /**
   * Paycheck compensation currencies to include.
   */
  compensationCurrencies?: Array<PublicPayrollCurrency>;
  /**
   * Pay cadences to include.
   */
  payFrequencies?: Array<PublicPayFrequency>;
  /**
   * Inclusive start of the half-open payday range.
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  paydayOnOrAfter?: string;
  /**
   * Exclusive end of the half-open payday range.
   * @pattern ^\d{4}-\d{2}-\d{2}$
   */
  paydayBefore?: string;
}
export declare namespace Payroll {
  export {
    type PublicPayrollList as PublicPayrollList,
    type PublicPayrollDetail as PublicPayrollDetail,
    type PublicPaycheckList as PublicPaycheckList,
    type PublicPaycheckDetail as PublicPaycheckDetail,
    type PublicPayrollSummary as PublicPayrollSummary,
    type PublicPayrollType as PublicPayrollType,
    type PublicPayrollSubtype as PublicPayrollSubtype,
    type PublicPayrollStatus as PublicPayrollStatus,
    type PublicPayrollCurrency as PublicPayrollCurrency,
    type PublicPayPeriod as PublicPayPeriod,
    type PublicPayFrequency as PublicPayFrequency,
    type PublicPayrollDetailTotals as PublicPayrollDetailTotals,
    type PublicPayrollFundingMethod as PublicPayrollFundingMethod,
    type PublicPayrollTimeline as PublicPayrollTimeline,
    type PublicPaycheckSummary as PublicPaycheckSummary,
    type PublicPaycheckPayroll as PublicPaycheckPayroll,
    type PublicPaycheckWorker as PublicPaycheckWorker,
    type PublicPaycheckStatus as PublicPaycheckStatus,
    type PublicPaycheckPaymentMethod as PublicPaycheckPaymentMethod,
    type PublicPaycheckDetailTotals as PublicPaycheckDetailTotals,
    type PublicExchangeRate as PublicExchangeRate,
    type PublicPaycheckEarning as PublicPaycheckEarning,
    type PublicPaycheckReimbursement as PublicPaycheckReimbursement,
    type PublicPaycheckDeduction as PublicPaycheckDeduction,
    type PublicPaycheckBenefit as PublicPaycheckBenefit,
    type PublicPaycheckTax as PublicPaycheckTax,
    type PublicFundingPayrollTotals as PublicFundingPayrollTotals,
    type PublicCurrencyMoneyAmount11 as PublicCurrencyMoneyAmount11,
    type PublicCurrencyMoneyAmount as PublicCurrencyMoneyAmount,
    type PublicCurrencyMoneyAmount1 as PublicCurrencyMoneyAmount1,
    type PublicCurrencyMoneyAmount2 as PublicCurrencyMoneyAmount2,
    type PublicCurrencyMoneyAmount3 as PublicCurrencyMoneyAmount3,
    type PublicCurrencyMoneyAmount4 as PublicCurrencyMoneyAmount4,
    type PublicCurrencyMoneyAmount5 as PublicCurrencyMoneyAmount5,
    type PublicCurrencyMoneyAmount6 as PublicCurrencyMoneyAmount6,
    type PublicCurrencyMoneyAmount7 as PublicCurrencyMoneyAmount7,
    type PublicCurrencyMoneyAmount8 as PublicCurrencyMoneyAmount8,
    type PublicCurrencyMoneyAmount9 as PublicCurrencyMoneyAmount9,
    type PublicCurrencyMoneyAmount10 as PublicCurrencyMoneyAmount10,
    type PublicPaycheckSummaryTotals as PublicPaycheckSummaryTotals,
    type PublicPaycheckCurrencyTotals as PublicPaycheckCurrencyTotals,
    type PublicExchangeRateValue as PublicExchangeRateValue,
    type PublicPayrollMoneyAmount as PublicPayrollMoneyAmount,
    type PublicHourlyRate as PublicHourlyRate,
    type PublicPayrollMoneyAmount1 as PublicPayrollMoneyAmount1,
    type PublicPaycheckDeductionTaxTreatment as PublicPaycheckDeductionTaxTreatment,
    type PublicPayrollMoneyAmount2 as PublicPayrollMoneyAmount2,
    type PublicPayrollMoneyAmount3 as PublicPayrollMoneyAmount3,
    type PublicPayrollMoneyAmount4 as PublicPayrollMoneyAmount4,
    type PublicTaxPayer as PublicTaxPayer,
    type PublicPaycheckSummaryCurrencyTotals as PublicPaycheckSummaryCurrencyTotals,
    type PublicCurrencyMoneyAmount12 as PublicCurrencyMoneyAmount12,
    type PublicHourlyRateAmount as PublicHourlyRateAmount,
    type PayrollListParams as PayrollListParams,
    type PayrollListPaychecksParams as PayrollListPaychecksParams,
  };
}
