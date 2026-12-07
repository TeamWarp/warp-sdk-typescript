// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import * as PublicWorkerAddressAPI from './workers';
import { getRequiredHeader, type HeadersLike } from '../internal/headers';
import { verifyWebhookSignature } from '../internal/webhook-verify';

export class Webhooks extends APIResource {
  /**
   * Verifies that `body` was signed with the webhook key, then parses it into a typed event.
   *
   * A refused delivery throws `WebhookVerificationError`; `isWebhookVerificationError` recognises it with
   * no setup. For `instanceof` against the `standardwebhooks` class of that name to match it in every
   * runtime, pass that class to `registerWebhookErrorClass` once at startup.
   */
  unwrap(body: string, { headers, key }: { headers: HeadersLike; key?: string }): ParsedWebhookEvent {
    const keyStr: string | null = key === undefined ? this._client.webhookSecret : key;
    if (keyStr === null) throw new Error('Webhook key must not be null in order to unwrap');
    verifyWebhookSignature(body, headers, keyStr);
    return JSON.parse(body) as ParsedWebhookEvent;
  }

  /**
   * Verifies that `body` was signed with the webhook key, throwing when it was not.
   *
   * `key` defaults to the client's `webhookSecret`. A missing signature header throws too.
   *
   * A refused delivery throws `WebhookVerificationError`; `isWebhookVerificationError` recognises it with
   * no setup. For `instanceof` against the `standardwebhooks` class of that name to match it in every
   * runtime, pass that class to `registerWebhookErrorClass` once at startup.
   */
  verifySignature(
    body: string,
    headers: HeadersLike,
    key: string | undefined | null = this._client.webhookSecret,
  ): void {
    const keyStr: string | null = key === undefined ? this._client.webhookSecret : key;
    if (keyStr === null)
      throw new Error(
        'The webhook secret must either be set using the env var, WARP_WEBHOOK_SECRET, on the client class, or passed to this function',
      );
    getRequiredHeader(headers, 'webhook-id');
    getRequiredHeader(headers, 'webhook-timestamp');
    getRequiredHeader(headers, 'webhook-signature');
    verifyWebhookSignature(body, headers, keyStr);
  }

  /**
   * Parses `body` into a typed event without verifying its signature.
   *
   * Only use this for a body whose signature was already verified, or in tests.
   */
  parseUnsafe(body: string): ParsedWebhookEvent {
    return JSON.parse(body) as ParsedWebhookEvent;
  }
}

export interface TimeOffRequestCreatedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'time_off.request.created';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: TimeOffRequestCreatedWebhookEvent.Data;
}

export namespace TimeOffRequestCreatedWebhookEvent {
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

export interface TimeOffRequestReviewedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'time_off.request.reviewed';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: TimeOffRequestReviewedWebhookEvent.Data;
}

export namespace TimeOffRequestReviewedWebhookEvent {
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

export interface TimeOffRequestDeletedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'time_off.request.deleted';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: TimeOffRequestDeletedWebhookEvent.Data;
}

export namespace TimeOffRequestDeletedWebhookEvent {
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

export interface TimeOffBalanceAdjustedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'time_off.balance.adjusted';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: Record<string, unknown>;
}

export interface WorkerCreatedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'worker.created';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  /**
   * A worker profile, including lifecycle, workplace, profile, and compensation fields.
   */
  data: WorkerCreatedWebhookEvent.Data;
}

export namespace WorkerCreatedWebhookEvent {
  export interface Data {
    /**
     * The id of the worker.
     * @pattern ^wrk_
     */
    id: string;
    position: string;
    type: 'employee' | 'contractor';
    status: 'draft' | 'invited' | 'onboarding' | 'active' | 'offboarding' | 'inactive';
    benefitEligible: boolean;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    startDate: string;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    endDate: string | null;
    isBusiness: boolean | null;
    businessName: string | null;
    firstName: string;
    lastName: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    email: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    workEmail: string | null;
    preferredName: string | null;
    /**
     * The worker's biological sex, or null when unavailable.
     */
    biologicalSex: 'male' | 'female' | null;
    /**
     * The worker's marital status, or null when unavailable.
     */
    maritalStatus: 'married' | 'not_married' | null;
    /**
     * The worker's date of birth, or null when unavailable.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    dateOfBirth: string | null;
    /**
     * The worker's personal phone number, or null when unavailable.
     */
    phone: string | null;
    /**
     * The worker's home address, or null when unavailable.
     */
    address: PublicWorkerAddressAPI.PublicWorkerAddress | null;
    /**
     * The "ui" name of a worker. If it's a business contractor business name is used. Otherwise we default to preferred name, then first-last.
     */
    displayName: string;
    /**
     * The IANA timezone of the worker (e.g., America/New_York).
     */
    timeZone: string | null;
    /**
     * The worker's dietary restrictions. Empty when none are recorded.
     */
    dietaryRestrictions: Array<
      | 'vegetarian'
      | 'vegan'
      | 'pescatarian'
      | 'halal'
      | 'kosher'
      | 'no_pork'
      | 'no_beef'
      | 'no_red_meat'
      | 'gluten_free'
      | 'dairy_free'
      | 'low_carb'
      | 'nut_allergy'
      | 'shellfish_allergy'
      | 'fish_allergy'
      | 'egg_allergy'
      | 'soy_allergy'
      | 'sesame_allergy'
    >;
    /**
     * The department the worker belongs to, or null if unassigned.
     */
    department: Data.Department | null;
    /**
     * The primary workplace the worker is assigned to, or null if unassigned.
     */
    primaryWorkplace: Data.PrimaryWorkplace | null;
    /**
     * The date the worker was most recently reactivated after an offboarding. This is distinct from startDate and is null if the worker has not been rehired.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    latestRehireDate: string | null;
    /**
     * The reason the worker was terminated, or null when no termination reason is recorded.
     */
    terminationReason: string | null;
    updatedAt: string;
    /**
     * The worker's current regular compensation, or the rate effective on a future start date. Null when the worker has no applicable regular pay rate or the API key lacks the corresponding compensation read scope.
     */
    compensation: PublicWorkerAddressAPI.PublicWorkerCompensation | null;
    /**
     * The worker's manager, or null if unassigned.
     */
    manager?: PublicWorkerAddressAPI.PublicWorkerManager | null;
    /**
     * The worker's stored T-shirt size, or null when unset or unavailable.
     */
    tShirtSize?: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL' | null;
    /**
     * The worker's assigned job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
    /**
     * The worker's custom field values. Every active company custom field appears; fields outside this API key's permission scopes are redacted (value null, redacted true) rather than omitted, so the list is identical across keys. Empty when the company has no custom fields.
     */
    customFields?: Array<PublicWorkerAddressAPI.PublicWorkerCustomField> | null;
  }

  export namespace Data {
    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface PrimaryWorkplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
      type: 'remote' | 'office';
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface WorkerUpdatedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'worker.updated';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  /**
   * A worker profile, including lifecycle, workplace, profile, and compensation fields.
   */
  data: WorkerUpdatedWebhookEvent.Data;
}

export namespace WorkerUpdatedWebhookEvent {
  export interface Data {
    /**
     * The id of the worker.
     * @pattern ^wrk_
     */
    id: string;
    position: string;
    type: 'employee' | 'contractor';
    status: 'draft' | 'invited' | 'onboarding' | 'active' | 'offboarding' | 'inactive';
    benefitEligible: boolean;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    startDate: string;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    endDate: string | null;
    isBusiness: boolean | null;
    businessName: string | null;
    firstName: string;
    lastName: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    email: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    workEmail: string | null;
    preferredName: string | null;
    /**
     * The worker's biological sex, or null when unavailable.
     */
    biologicalSex: 'male' | 'female' | null;
    /**
     * The worker's marital status, or null when unavailable.
     */
    maritalStatus: 'married' | 'not_married' | null;
    /**
     * The worker's date of birth, or null when unavailable.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    dateOfBirth: string | null;
    /**
     * The worker's personal phone number, or null when unavailable.
     */
    phone: string | null;
    /**
     * The worker's home address, or null when unavailable.
     */
    address: PublicWorkerAddressAPI.PublicWorkerAddress | null;
    /**
     * The "ui" name of a worker. If it's a business contractor business name is used. Otherwise we default to preferred name, then first-last.
     */
    displayName: string;
    /**
     * The IANA timezone of the worker (e.g., America/New_York).
     */
    timeZone: string | null;
    /**
     * The worker's dietary restrictions. Empty when none are recorded.
     */
    dietaryRestrictions: Array<
      | 'vegetarian'
      | 'vegan'
      | 'pescatarian'
      | 'halal'
      | 'kosher'
      | 'no_pork'
      | 'no_beef'
      | 'no_red_meat'
      | 'gluten_free'
      | 'dairy_free'
      | 'low_carb'
      | 'nut_allergy'
      | 'shellfish_allergy'
      | 'fish_allergy'
      | 'egg_allergy'
      | 'soy_allergy'
      | 'sesame_allergy'
    >;
    /**
     * The department the worker belongs to, or null if unassigned.
     */
    department: Data.Department | null;
    /**
     * The primary workplace the worker is assigned to, or null if unassigned.
     */
    primaryWorkplace: Data.PrimaryWorkplace | null;
    /**
     * The date the worker was most recently reactivated after an offboarding. This is distinct from startDate and is null if the worker has not been rehired.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    latestRehireDate: string | null;
    /**
     * The reason the worker was terminated, or null when no termination reason is recorded.
     */
    terminationReason: string | null;
    updatedAt: string;
    /**
     * The worker's current regular compensation, or the rate effective on a future start date. Null when the worker has no applicable regular pay rate or the API key lacks the corresponding compensation read scope.
     */
    compensation: PublicWorkerAddressAPI.PublicWorkerCompensation | null;
    /**
     * The worker's manager, or null if unassigned.
     */
    manager?: PublicWorkerAddressAPI.PublicWorkerManager | null;
    /**
     * The worker's stored T-shirt size, or null when unset or unavailable.
     */
    tShirtSize?: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL' | null;
    /**
     * The worker's assigned job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
    /**
     * The worker's custom field values. Every active company custom field appears; fields outside this API key's permission scopes are redacted (value null, redacted true) rather than omitted, so the list is identical across keys. Empty when the company has no custom fields.
     */
    customFields?: Array<PublicWorkerAddressAPI.PublicWorkerCustomField> | null;
  }

  export namespace Data {
    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface PrimaryWorkplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
      type: 'remote' | 'office';
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface WorkerDeletedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'worker.deleted';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  /**
   * A worker profile, including lifecycle, workplace, profile, and compensation fields.
   */
  data: WorkerDeletedWebhookEvent.Data;
}

export namespace WorkerDeletedWebhookEvent {
  export interface Data {
    /**
     * The id of the worker.
     * @pattern ^wrk_
     */
    id: string;
    position: string;
    type: 'employee' | 'contractor';
    status: 'draft' | 'invited' | 'onboarding' | 'active' | 'offboarding' | 'inactive';
    benefitEligible: boolean;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    startDate: string;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    endDate: string | null;
    isBusiness: boolean | null;
    businessName: string | null;
    firstName: string;
    lastName: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    email: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    workEmail: string | null;
    preferredName: string | null;
    /**
     * The worker's biological sex, or null when unavailable.
     */
    biologicalSex: 'male' | 'female' | null;
    /**
     * The worker's marital status, or null when unavailable.
     */
    maritalStatus: 'married' | 'not_married' | null;
    /**
     * The worker's date of birth, or null when unavailable.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    dateOfBirth: string | null;
    /**
     * The worker's personal phone number, or null when unavailable.
     */
    phone: string | null;
    /**
     * The worker's home address, or null when unavailable.
     */
    address: PublicWorkerAddressAPI.PublicWorkerAddress | null;
    /**
     * The "ui" name of a worker. If it's a business contractor business name is used. Otherwise we default to preferred name, then first-last.
     */
    displayName: string;
    /**
     * The IANA timezone of the worker (e.g., America/New_York).
     */
    timeZone: string | null;
    /**
     * The worker's dietary restrictions. Empty when none are recorded.
     */
    dietaryRestrictions: Array<
      | 'vegetarian'
      | 'vegan'
      | 'pescatarian'
      | 'halal'
      | 'kosher'
      | 'no_pork'
      | 'no_beef'
      | 'no_red_meat'
      | 'gluten_free'
      | 'dairy_free'
      | 'low_carb'
      | 'nut_allergy'
      | 'shellfish_allergy'
      | 'fish_allergy'
      | 'egg_allergy'
      | 'soy_allergy'
      | 'sesame_allergy'
    >;
    /**
     * The department the worker belongs to, or null if unassigned.
     */
    department: Data.Department | null;
    /**
     * The primary workplace the worker is assigned to, or null if unassigned.
     */
    primaryWorkplace: Data.PrimaryWorkplace | null;
    /**
     * The date the worker was most recently reactivated after an offboarding. This is distinct from startDate and is null if the worker has not been rehired.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    latestRehireDate: string | null;
    /**
     * The reason the worker was terminated, or null when no termination reason is recorded.
     */
    terminationReason: string | null;
    updatedAt: string;
    /**
     * The worker's current regular compensation, or the rate effective on a future start date. Null when the worker has no applicable regular pay rate or the API key lacks the corresponding compensation read scope.
     */
    compensation: PublicWorkerAddressAPI.PublicWorkerCompensation | null;
    /**
     * The worker's manager, or null if unassigned.
     */
    manager?: PublicWorkerAddressAPI.PublicWorkerManager | null;
    /**
     * The worker's stored T-shirt size, or null when unset or unavailable.
     */
    tShirtSize?: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL' | null;
    /**
     * The worker's assigned job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
    /**
     * The worker's custom field values. Every active company custom field appears; fields outside this API key's permission scopes are redacted (value null, redacted true) rather than omitted, so the list is identical across keys. Empty when the company has no custom fields.
     */
    customFields?: Array<PublicWorkerAddressAPI.PublicWorkerCustomField> | null;
  }

  export namespace Data {
    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface PrimaryWorkplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
      type: 'remote' | 'office';
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface WorkerInviteSentWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'worker.invite_sent';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  /**
   * A worker profile, including lifecycle, workplace, profile, and compensation fields.
   */
  data: WorkerInviteSentWebhookEvent.Data;
}

export namespace WorkerInviteSentWebhookEvent {
  export interface Data {
    /**
     * The id of the worker.
     * @pattern ^wrk_
     */
    id: string;
    position: string;
    type: 'employee' | 'contractor';
    status: 'draft' | 'invited' | 'onboarding' | 'active' | 'offboarding' | 'inactive';
    benefitEligible: boolean;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    startDate: string;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    endDate: string | null;
    isBusiness: boolean | null;
    businessName: string | null;
    firstName: string;
    lastName: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    email: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    workEmail: string | null;
    preferredName: string | null;
    /**
     * The worker's biological sex, or null when unavailable.
     */
    biologicalSex: 'male' | 'female' | null;
    /**
     * The worker's marital status, or null when unavailable.
     */
    maritalStatus: 'married' | 'not_married' | null;
    /**
     * The worker's date of birth, or null when unavailable.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    dateOfBirth: string | null;
    /**
     * The worker's personal phone number, or null when unavailable.
     */
    phone: string | null;
    /**
     * The worker's home address, or null when unavailable.
     */
    address: PublicWorkerAddressAPI.PublicWorkerAddress | null;
    /**
     * The "ui" name of a worker. If it's a business contractor business name is used. Otherwise we default to preferred name, then first-last.
     */
    displayName: string;
    /**
     * The IANA timezone of the worker (e.g., America/New_York).
     */
    timeZone: string | null;
    /**
     * The worker's dietary restrictions. Empty when none are recorded.
     */
    dietaryRestrictions: Array<
      | 'vegetarian'
      | 'vegan'
      | 'pescatarian'
      | 'halal'
      | 'kosher'
      | 'no_pork'
      | 'no_beef'
      | 'no_red_meat'
      | 'gluten_free'
      | 'dairy_free'
      | 'low_carb'
      | 'nut_allergy'
      | 'shellfish_allergy'
      | 'fish_allergy'
      | 'egg_allergy'
      | 'soy_allergy'
      | 'sesame_allergy'
    >;
    /**
     * The department the worker belongs to, or null if unassigned.
     */
    department: Data.Department | null;
    /**
     * The primary workplace the worker is assigned to, or null if unassigned.
     */
    primaryWorkplace: Data.PrimaryWorkplace | null;
    /**
     * The date the worker was most recently reactivated after an offboarding. This is distinct from startDate and is null if the worker has not been rehired.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    latestRehireDate: string | null;
    /**
     * The reason the worker was terminated, or null when no termination reason is recorded.
     */
    terminationReason: string | null;
    updatedAt: string;
    /**
     * The worker's current regular compensation, or the rate effective on a future start date. Null when the worker has no applicable regular pay rate or the API key lacks the corresponding compensation read scope.
     */
    compensation: PublicWorkerAddressAPI.PublicWorkerCompensation | null;
    /**
     * The worker's manager, or null if unassigned.
     */
    manager?: PublicWorkerAddressAPI.PublicWorkerManager | null;
    /**
     * The worker's stored T-shirt size, or null when unset or unavailable.
     */
    tShirtSize?: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL' | null;
    /**
     * The worker's assigned job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
    /**
     * The worker's custom field values. Every active company custom field appears; fields outside this API key's permission scopes are redacted (value null, redacted true) rather than omitted, so the list is identical across keys. Empty when the company has no custom fields.
     */
    customFields?: Array<PublicWorkerAddressAPI.PublicWorkerCustomField> | null;
  }

  export namespace Data {
    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface PrimaryWorkplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
      type: 'remote' | 'office';
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface WorkerInviteAcceptedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'worker.invite_accepted';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  /**
   * A worker profile, including lifecycle, workplace, profile, and compensation fields.
   */
  data: WorkerInviteAcceptedWebhookEvent.Data;
}

export namespace WorkerInviteAcceptedWebhookEvent {
  export interface Data {
    /**
     * The id of the worker.
     * @pattern ^wrk_
     */
    id: string;
    position: string;
    type: 'employee' | 'contractor';
    status: 'draft' | 'invited' | 'onboarding' | 'active' | 'offboarding' | 'inactive';
    benefitEligible: boolean;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    startDate: string;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    endDate: string | null;
    isBusiness: boolean | null;
    businessName: string | null;
    firstName: string;
    lastName: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    email: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    workEmail: string | null;
    preferredName: string | null;
    /**
     * The worker's biological sex, or null when unavailable.
     */
    biologicalSex: 'male' | 'female' | null;
    /**
     * The worker's marital status, or null when unavailable.
     */
    maritalStatus: 'married' | 'not_married' | null;
    /**
     * The worker's date of birth, or null when unavailable.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    dateOfBirth: string | null;
    /**
     * The worker's personal phone number, or null when unavailable.
     */
    phone: string | null;
    /**
     * The worker's home address, or null when unavailable.
     */
    address: PublicWorkerAddressAPI.PublicWorkerAddress | null;
    /**
     * The "ui" name of a worker. If it's a business contractor business name is used. Otherwise we default to preferred name, then first-last.
     */
    displayName: string;
    /**
     * The IANA timezone of the worker (e.g., America/New_York).
     */
    timeZone: string | null;
    /**
     * The worker's dietary restrictions. Empty when none are recorded.
     */
    dietaryRestrictions: Array<
      | 'vegetarian'
      | 'vegan'
      | 'pescatarian'
      | 'halal'
      | 'kosher'
      | 'no_pork'
      | 'no_beef'
      | 'no_red_meat'
      | 'gluten_free'
      | 'dairy_free'
      | 'low_carb'
      | 'nut_allergy'
      | 'shellfish_allergy'
      | 'fish_allergy'
      | 'egg_allergy'
      | 'soy_allergy'
      | 'sesame_allergy'
    >;
    /**
     * The department the worker belongs to, or null if unassigned.
     */
    department: Data.Department | null;
    /**
     * The primary workplace the worker is assigned to, or null if unassigned.
     */
    primaryWorkplace: Data.PrimaryWorkplace | null;
    /**
     * The date the worker was most recently reactivated after an offboarding. This is distinct from startDate and is null if the worker has not been rehired.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    latestRehireDate: string | null;
    /**
     * The reason the worker was terminated, or null when no termination reason is recorded.
     */
    terminationReason: string | null;
    updatedAt: string;
    /**
     * The worker's current regular compensation, or the rate effective on a future start date. Null when the worker has no applicable regular pay rate or the API key lacks the corresponding compensation read scope.
     */
    compensation: PublicWorkerAddressAPI.PublicWorkerCompensation | null;
    /**
     * The worker's manager, or null if unassigned.
     */
    manager?: PublicWorkerAddressAPI.PublicWorkerManager | null;
    /**
     * The worker's stored T-shirt size, or null when unset or unavailable.
     */
    tShirtSize?: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL' | null;
    /**
     * The worker's assigned job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
    /**
     * The worker's custom field values. Every active company custom field appears; fields outside this API key's permission scopes are redacted (value null, redacted true) rather than omitted, so the list is identical across keys. Empty when the company has no custom fields.
     */
    customFields?: Array<PublicWorkerAddressAPI.PublicWorkerCustomField> | null;
  }

  export namespace Data {
    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface PrimaryWorkplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
      type: 'remote' | 'office';
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface WorkerOnboardingCompletedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'worker.onboarding_completed';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  /**
   * A worker profile, including lifecycle, workplace, profile, and compensation fields.
   */
  data: WorkerOnboardingCompletedWebhookEvent.Data;
}

export namespace WorkerOnboardingCompletedWebhookEvent {
  export interface Data {
    /**
     * The id of the worker.
     * @pattern ^wrk_
     */
    id: string;
    position: string;
    type: 'employee' | 'contractor';
    status: 'draft' | 'invited' | 'onboarding' | 'active' | 'offboarding' | 'inactive';
    benefitEligible: boolean;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    startDate: string;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    endDate: string | null;
    isBusiness: boolean | null;
    businessName: string | null;
    firstName: string;
    lastName: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    email: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    workEmail: string | null;
    preferredName: string | null;
    /**
     * The worker's biological sex, or null when unavailable.
     */
    biologicalSex: 'male' | 'female' | null;
    /**
     * The worker's marital status, or null when unavailable.
     */
    maritalStatus: 'married' | 'not_married' | null;
    /**
     * The worker's date of birth, or null when unavailable.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    dateOfBirth: string | null;
    /**
     * The worker's personal phone number, or null when unavailable.
     */
    phone: string | null;
    /**
     * The worker's home address, or null when unavailable.
     */
    address: PublicWorkerAddressAPI.PublicWorkerAddress | null;
    /**
     * The "ui" name of a worker. If it's a business contractor business name is used. Otherwise we default to preferred name, then first-last.
     */
    displayName: string;
    /**
     * The IANA timezone of the worker (e.g., America/New_York).
     */
    timeZone: string | null;
    /**
     * The worker's dietary restrictions. Empty when none are recorded.
     */
    dietaryRestrictions: Array<
      | 'vegetarian'
      | 'vegan'
      | 'pescatarian'
      | 'halal'
      | 'kosher'
      | 'no_pork'
      | 'no_beef'
      | 'no_red_meat'
      | 'gluten_free'
      | 'dairy_free'
      | 'low_carb'
      | 'nut_allergy'
      | 'shellfish_allergy'
      | 'fish_allergy'
      | 'egg_allergy'
      | 'soy_allergy'
      | 'sesame_allergy'
    >;
    /**
     * The department the worker belongs to, or null if unassigned.
     */
    department: Data.Department | null;
    /**
     * The primary workplace the worker is assigned to, or null if unassigned.
     */
    primaryWorkplace: Data.PrimaryWorkplace | null;
    /**
     * The date the worker was most recently reactivated after an offboarding. This is distinct from startDate and is null if the worker has not been rehired.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    latestRehireDate: string | null;
    /**
     * The reason the worker was terminated, or null when no termination reason is recorded.
     */
    terminationReason: string | null;
    updatedAt: string;
    /**
     * The worker's current regular compensation, or the rate effective on a future start date. Null when the worker has no applicable regular pay rate or the API key lacks the corresponding compensation read scope.
     */
    compensation: PublicWorkerAddressAPI.PublicWorkerCompensation | null;
    /**
     * The worker's manager, or null if unassigned.
     */
    manager?: PublicWorkerAddressAPI.PublicWorkerManager | null;
    /**
     * The worker's stored T-shirt size, or null when unset or unavailable.
     */
    tShirtSize?: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL' | null;
    /**
     * The worker's assigned job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
    /**
     * The worker's custom field values. Every active company custom field appears; fields outside this API key's permission scopes are redacted (value null, redacted true) rather than omitted, so the list is identical across keys. Empty when the company has no custom fields.
     */
    customFields?: Array<PublicWorkerAddressAPI.PublicWorkerCustomField> | null;
  }

  export namespace Data {
    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface PrimaryWorkplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
      type: 'remote' | 'office';
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface WorkerOffboardingStartedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'worker.offboarding_started';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  /**
   * A worker profile, including lifecycle, workplace, profile, and compensation fields.
   */
  data: WorkerOffboardingStartedWebhookEvent.Data;
}

export namespace WorkerOffboardingStartedWebhookEvent {
  export interface Data {
    /**
     * The id of the worker.
     * @pattern ^wrk_
     */
    id: string;
    position: string;
    type: 'employee' | 'contractor';
    status: 'draft' | 'invited' | 'onboarding' | 'active' | 'offboarding' | 'inactive';
    benefitEligible: boolean;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    startDate: string;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    endDate: string | null;
    isBusiness: boolean | null;
    businessName: string | null;
    firstName: string;
    lastName: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    email: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    workEmail: string | null;
    preferredName: string | null;
    /**
     * The worker's biological sex, or null when unavailable.
     */
    biologicalSex: 'male' | 'female' | null;
    /**
     * The worker's marital status, or null when unavailable.
     */
    maritalStatus: 'married' | 'not_married' | null;
    /**
     * The worker's date of birth, or null when unavailable.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    dateOfBirth: string | null;
    /**
     * The worker's personal phone number, or null when unavailable.
     */
    phone: string | null;
    /**
     * The worker's home address, or null when unavailable.
     */
    address: PublicWorkerAddressAPI.PublicWorkerAddress | null;
    /**
     * The "ui" name of a worker. If it's a business contractor business name is used. Otherwise we default to preferred name, then first-last.
     */
    displayName: string;
    /**
     * The IANA timezone of the worker (e.g., America/New_York).
     */
    timeZone: string | null;
    /**
     * The worker's dietary restrictions. Empty when none are recorded.
     */
    dietaryRestrictions: Array<
      | 'vegetarian'
      | 'vegan'
      | 'pescatarian'
      | 'halal'
      | 'kosher'
      | 'no_pork'
      | 'no_beef'
      | 'no_red_meat'
      | 'gluten_free'
      | 'dairy_free'
      | 'low_carb'
      | 'nut_allergy'
      | 'shellfish_allergy'
      | 'fish_allergy'
      | 'egg_allergy'
      | 'soy_allergy'
      | 'sesame_allergy'
    >;
    /**
     * The department the worker belongs to, or null if unassigned.
     */
    department: Data.Department | null;
    /**
     * The primary workplace the worker is assigned to, or null if unassigned.
     */
    primaryWorkplace: Data.PrimaryWorkplace | null;
    /**
     * The date the worker was most recently reactivated after an offboarding. This is distinct from startDate and is null if the worker has not been rehired.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    latestRehireDate: string | null;
    /**
     * The reason the worker was terminated, or null when no termination reason is recorded.
     */
    terminationReason: string | null;
    updatedAt: string;
    /**
     * The worker's current regular compensation, or the rate effective on a future start date. Null when the worker has no applicable regular pay rate or the API key lacks the corresponding compensation read scope.
     */
    compensation: PublicWorkerAddressAPI.PublicWorkerCompensation | null;
    /**
     * The worker's manager, or null if unassigned.
     */
    manager?: PublicWorkerAddressAPI.PublicWorkerManager | null;
    /**
     * The worker's stored T-shirt size, or null when unset or unavailable.
     */
    tShirtSize?: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL' | null;
    /**
     * The worker's assigned job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
    /**
     * The worker's custom field values. Every active company custom field appears; fields outside this API key's permission scopes are redacted (value null, redacted true) rather than omitted, so the list is identical across keys. Empty when the company has no custom fields.
     */
    customFields?: Array<PublicWorkerAddressAPI.PublicWorkerCustomField> | null;
  }

  export namespace Data {
    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface PrimaryWorkplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
      type: 'remote' | 'office';
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface WorkerOffboardedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'worker.offboarded';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  /**
   * A worker profile, including lifecycle, workplace, profile, and compensation fields.
   */
  data: WorkerOffboardedWebhookEvent.Data;
}

export namespace WorkerOffboardedWebhookEvent {
  export interface Data {
    /**
     * The id of the worker.
     * @pattern ^wrk_
     */
    id: string;
    position: string;
    type: 'employee' | 'contractor';
    status: 'draft' | 'invited' | 'onboarding' | 'active' | 'offboarding' | 'inactive';
    benefitEligible: boolean;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    startDate: string;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    endDate: string | null;
    isBusiness: boolean | null;
    businessName: string | null;
    firstName: string;
    lastName: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    email: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    workEmail: string | null;
    preferredName: string | null;
    /**
     * The worker's biological sex, or null when unavailable.
     */
    biologicalSex: 'male' | 'female' | null;
    /**
     * The worker's marital status, or null when unavailable.
     */
    maritalStatus: 'married' | 'not_married' | null;
    /**
     * The worker's date of birth, or null when unavailable.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    dateOfBirth: string | null;
    /**
     * The worker's personal phone number, or null when unavailable.
     */
    phone: string | null;
    /**
     * The worker's home address, or null when unavailable.
     */
    address: PublicWorkerAddressAPI.PublicWorkerAddress | null;
    /**
     * The "ui" name of a worker. If it's a business contractor business name is used. Otherwise we default to preferred name, then first-last.
     */
    displayName: string;
    /**
     * The IANA timezone of the worker (e.g., America/New_York).
     */
    timeZone: string | null;
    /**
     * The worker's dietary restrictions. Empty when none are recorded.
     */
    dietaryRestrictions: Array<
      | 'vegetarian'
      | 'vegan'
      | 'pescatarian'
      | 'halal'
      | 'kosher'
      | 'no_pork'
      | 'no_beef'
      | 'no_red_meat'
      | 'gluten_free'
      | 'dairy_free'
      | 'low_carb'
      | 'nut_allergy'
      | 'shellfish_allergy'
      | 'fish_allergy'
      | 'egg_allergy'
      | 'soy_allergy'
      | 'sesame_allergy'
    >;
    /**
     * The department the worker belongs to, or null if unassigned.
     */
    department: Data.Department | null;
    /**
     * The primary workplace the worker is assigned to, or null if unassigned.
     */
    primaryWorkplace: Data.PrimaryWorkplace | null;
    /**
     * The date the worker was most recently reactivated after an offboarding. This is distinct from startDate and is null if the worker has not been rehired.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    latestRehireDate: string | null;
    /**
     * The reason the worker was terminated, or null when no termination reason is recorded.
     */
    terminationReason: string | null;
    updatedAt: string;
    /**
     * The worker's current regular compensation, or the rate effective on a future start date. Null when the worker has no applicable regular pay rate or the API key lacks the corresponding compensation read scope.
     */
    compensation: PublicWorkerAddressAPI.PublicWorkerCompensation | null;
    /**
     * The worker's manager, or null if unassigned.
     */
    manager?: PublicWorkerAddressAPI.PublicWorkerManager | null;
    /**
     * The worker's stored T-shirt size, or null when unset or unavailable.
     */
    tShirtSize?: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL' | null;
    /**
     * The worker's assigned job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
    /**
     * The worker's custom field values. Every active company custom field appears; fields outside this API key's permission scopes are redacted (value null, redacted true) rather than omitted, so the list is identical across keys. Empty when the company has no custom fields.
     */
    customFields?: Array<PublicWorkerAddressAPI.PublicWorkerCustomField> | null;
  }

  export namespace Data {
    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface PrimaryWorkplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
      type: 'remote' | 'office';
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface WorkerReactivatedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'worker.reactivated';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  /**
   * A worker profile, including lifecycle, workplace, profile, and compensation fields.
   */
  data: WorkerReactivatedWebhookEvent.Data;
}

export namespace WorkerReactivatedWebhookEvent {
  export interface Data {
    /**
     * The id of the worker.
     * @pattern ^wrk_
     */
    id: string;
    position: string;
    type: 'employee' | 'contractor';
    status: 'draft' | 'invited' | 'onboarding' | 'active' | 'offboarding' | 'inactive';
    benefitEligible: boolean;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    startDate: string;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    endDate: string | null;
    isBusiness: boolean | null;
    businessName: string | null;
    firstName: string;
    lastName: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    email: string;
    /**
     * An email with a reasonably valid regex (based on RFC 5321 atext characters)
     * @format email
     */
    workEmail: string | null;
    preferredName: string | null;
    /**
     * The worker's biological sex, or null when unavailable.
     */
    biologicalSex: 'male' | 'female' | null;
    /**
     * The worker's marital status, or null when unavailable.
     */
    maritalStatus: 'married' | 'not_married' | null;
    /**
     * The worker's date of birth, or null when unavailable.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    dateOfBirth: string | null;
    /**
     * The worker's personal phone number, or null when unavailable.
     */
    phone: string | null;
    /**
     * The worker's home address, or null when unavailable.
     */
    address: PublicWorkerAddressAPI.PublicWorkerAddress | null;
    /**
     * The "ui" name of a worker. If it's a business contractor business name is used. Otherwise we default to preferred name, then first-last.
     */
    displayName: string;
    /**
     * The IANA timezone of the worker (e.g., America/New_York).
     */
    timeZone: string | null;
    /**
     * The worker's dietary restrictions. Empty when none are recorded.
     */
    dietaryRestrictions: Array<
      | 'vegetarian'
      | 'vegan'
      | 'pescatarian'
      | 'halal'
      | 'kosher'
      | 'no_pork'
      | 'no_beef'
      | 'no_red_meat'
      | 'gluten_free'
      | 'dairy_free'
      | 'low_carb'
      | 'nut_allergy'
      | 'shellfish_allergy'
      | 'fish_allergy'
      | 'egg_allergy'
      | 'soy_allergy'
      | 'sesame_allergy'
    >;
    /**
     * The department the worker belongs to, or null if unassigned.
     */
    department: Data.Department | null;
    /**
     * The primary workplace the worker is assigned to, or null if unassigned.
     */
    primaryWorkplace: Data.PrimaryWorkplace | null;
    /**
     * The date the worker was most recently reactivated after an offboarding. This is distinct from startDate and is null if the worker has not been rehired.
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    latestRehireDate: string | null;
    /**
     * The reason the worker was terminated, or null when no termination reason is recorded.
     */
    terminationReason: string | null;
    updatedAt: string;
    /**
     * The worker's current regular compensation, or the rate effective on a future start date. Null when the worker has no applicable regular pay rate or the API key lacks the corresponding compensation read scope.
     */
    compensation: PublicWorkerAddressAPI.PublicWorkerCompensation | null;
    /**
     * The worker's manager, or null if unassigned.
     */
    manager?: PublicWorkerAddressAPI.PublicWorkerManager | null;
    /**
     * The worker's stored T-shirt size, or null when unset or unavailable.
     */
    tShirtSize?: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL' | null;
    /**
     * The worker's assigned job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
    /**
     * The worker's custom field values. Every active company custom field appears; fields outside this API key's permission scopes are redacted (value null, redacted true) rather than omitted, so the list is identical across keys. Empty when the company has no custom fields.
     */
    customFields?: Array<PublicWorkerAddressAPI.PublicWorkerCustomField> | null;
  }

  export namespace Data {
    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface PrimaryWorkplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
      type: 'remote' | 'office';
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface OfferCreatedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'offer.created';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: OfferCreatedWebhookEvent.Data;
}

export namespace OfferCreatedWebhookEvent {
  export interface Data {
    /**
     * The tag of the offer.
     * @pattern ^offr_
     */
    id: string;
    status: 'draft' | 'sent' | 'accepted' | 'void' | 'expired';
    workerType: 'employee' | 'us_contractor' | 'global_contractor' | 'eor_employee';
    candidate: Data.Candidate;
    position: Data.Position;
    department: Data.Department | null;
    workplace: Data.Workplace | null;
    manager: Data.Manager | null;
    /**
     * Display name of the person or company that sent the offer. Null for offers not yet sent.
     */
    sentBy: string | null;
    compensation: Data.Compensation;
    /**
     * The candidate-facing offer portal URL. Null for offers that have not been sent.
     */
    offerUrl: string | null;
    expirationTime: string | null;
    lastViewedAt: string | null;
    createdAt: string;
    /**
     * The reason the offer was voided. Null for offers that have not been voided.
     */
    voidReason?: 'replaced' | 'candidate_declined' | 'other' | null;
    /**
     * Additional notes explaining why the offer was voided.
     */
    voidNotes?: string | null;
    /**
     * The offer's job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
  }

  export namespace Data {
    export interface Candidate {
      firstName: string;
      lastName: string;
      /**
       * An email with a reasonably valid regex (based on RFC 5321 atext characters)
       * @format email
       */
      email: string;
      contractorDetails: Candidate.ContractorDetails | null;
    }

    export namespace Candidate {
      export interface ContractorDetails {
        isBusiness: boolean;
        legalBusinessName: string | null;
      }
    }

    export interface Position {
      title: string;
      /**
       * @pattern ^\d{4}-\d{2}-\d{2}$
       */
      startDate: string;
      country:
        | 'AD'
        | 'AE'
        | 'AF'
        | 'AG'
        | 'AI'
        | 'AL'
        | 'AM'
        | 'AO'
        | 'AQ'
        | 'AR'
        | 'AS'
        | 'AT'
        | 'AU'
        | 'AW'
        | 'AX'
        | 'AZ'
        | 'BA'
        | 'BB'
        | 'BD'
        | 'BE'
        | 'BF'
        | 'BG'
        | 'BH'
        | 'BI'
        | 'BJ'
        | 'BL'
        | 'BM'
        | 'BN'
        | 'BO'
        | 'BQ'
        | 'BR'
        | 'BS'
        | 'BT'
        | 'BV'
        | 'BW'
        | 'BY'
        | 'BZ'
        | 'CA'
        | 'CC'
        | 'CD'
        | 'CF'
        | 'CG'
        | 'CH'
        | 'CI'
        | 'CK'
        | 'CL'
        | 'CM'
        | 'CN'
        | 'CO'
        | 'CR'
        | 'CU'
        | 'CV'
        | 'CW'
        | 'CX'
        | 'CY'
        | 'CZ'
        | 'DE'
        | 'DJ'
        | 'DK'
        | 'DM'
        | 'DO'
        | 'DZ'
        | 'EC'
        | 'EE'
        | 'EG'
        | 'EH'
        | 'ER'
        | 'ES'
        | 'ET'
        | 'FI'
        | 'FJ'
        | 'FK'
        | 'FM'
        | 'FO'
        | 'FR'
        | 'GA'
        | 'GB'
        | 'GD'
        | 'GE'
        | 'GF'
        | 'GG'
        | 'GH'
        | 'GI'
        | 'GL'
        | 'GM'
        | 'GN'
        | 'GP'
        | 'GQ'
        | 'GR'
        | 'GS'
        | 'GT'
        | 'GU'
        | 'GW'
        | 'GY'
        | 'HK'
        | 'HM'
        | 'HN'
        | 'HR'
        | 'HT'
        | 'HU'
        | 'ID'
        | 'IE'
        | 'IL'
        | 'IM'
        | 'IN'
        | 'IO'
        | 'IQ'
        | 'IR'
        | 'IS'
        | 'IT'
        | 'JE'
        | 'JM'
        | 'JO'
        | 'JP'
        | 'KE'
        | 'KG'
        | 'KH'
        | 'KI'
        | 'KM'
        | 'KN'
        | 'KP'
        | 'KR'
        | 'KW'
        | 'KY'
        | 'KZ'
        | 'LA'
        | 'LB'
        | 'LC'
        | 'LI'
        | 'LK'
        | 'LR'
        | 'LS'
        | 'LT'
        | 'LU'
        | 'LV'
        | 'LY'
        | 'MA'
        | 'MC'
        | 'MD'
        | 'ME'
        | 'MF'
        | 'MG'
        | 'MH'
        | 'MK'
        | 'ML'
        | 'MM'
        | 'MN'
        | 'MO'
        | 'MP'
        | 'MQ'
        | 'MR'
        | 'MS'
        | 'MT'
        | 'MU'
        | 'MV'
        | 'MW'
        | 'MX'
        | 'MY'
        | 'MZ'
        | 'NA'
        | 'NC'
        | 'NE'
        | 'NF'
        | 'NG'
        | 'NI'
        | 'NL'
        | 'NO'
        | 'NP'
        | 'NR'
        | 'NU'
        | 'NZ'
        | 'OM'
        | 'PA'
        | 'PE'
        | 'PF'
        | 'PG'
        | 'PH'
        | 'PK'
        | 'PL'
        | 'PM'
        | 'PN'
        | 'PR'
        | 'PS'
        | 'PT'
        | 'PW'
        | 'PY'
        | 'QA'
        | 'RE'
        | 'RO'
        | 'RS'
        | 'RU'
        | 'RW'
        | 'SA'
        | 'SB'
        | 'SC'
        | 'SD'
        | 'SE'
        | 'SG'
        | 'SH'
        | 'SI'
        | 'SJ'
        | 'SK'
        | 'SL'
        | 'SM'
        | 'SN'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SV'
        | 'SX'
        | 'SY'
        | 'SZ'
        | 'TC'
        | 'TD'
        | 'TF'
        | 'TG'
        | 'TH'
        | 'TJ'
        | 'TK'
        | 'TL'
        | 'TM'
        | 'TN'
        | 'TO'
        | 'TR'
        | 'TT'
        | 'TV'
        | 'TW'
        | 'TZ'
        | 'UA'
        | 'UG'
        | 'UM'
        | 'US'
        | 'UY'
        | 'UZ'
        | 'VA'
        | 'VC'
        | 'VE'
        | 'VG'
        | 'VI'
        | 'VN'
        | 'VU'
        | 'WF'
        | 'WS'
        | 'XK'
        | 'YE'
        | 'YT'
        | 'ZA'
        | 'ZM'
        | 'ZW';
      scopeOfWork: string | null;
    }

    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface Workplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
    }

    export interface Manager {
      /**
       * The id of the worker.
       * @pattern ^wrk_
       */
      id: string;
      name: string | null;
    }

    export interface Compensation {
      basePay: Compensation.BasePay;
      signOnBonus: Compensation.SignOnBonus | null;
      relocationBonus: Compensation.RelocationBonus | null;
      stock: Compensation.Stock | null;
    }

    export namespace Compensation {
      export interface BasePay {
        amount: BasePay.Amount;
        basis: 'year' | 'month' | 'week' | 'hour' | 'variable';
        type: 'fixed' | 'pay_as_you_go' | null;
        variableRate: BasePay.VariableRate | null;
      }

      export namespace BasePay {
        export interface Amount {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }

        export interface VariableRate {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }
      }

      export interface SignOnBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface RelocationBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface Stock {
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        options: number;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        vestingScheduleMonths: number | null;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        cliffMonths: number | null;
      }
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface OfferSignatureRequestedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'offer.signature_requested';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: OfferSignatureRequestedWebhookEvent.Data;
}

export namespace OfferSignatureRequestedWebhookEvent {
  export interface Data {
    /**
     * The tag of the offer.
     * @pattern ^offr_
     */
    id: string;
    status: 'draft' | 'sent' | 'accepted' | 'void' | 'expired';
    workerType: 'employee' | 'us_contractor' | 'global_contractor' | 'eor_employee';
    candidate: Data.Candidate;
    position: Data.Position;
    department: Data.Department | null;
    workplace: Data.Workplace | null;
    manager: Data.Manager | null;
    /**
     * Display name of the person or company that sent the offer. Null for offers not yet sent.
     */
    sentBy: string | null;
    compensation: Data.Compensation;
    /**
     * The candidate-facing offer portal URL. Null for offers that have not been sent.
     */
    offerUrl: string | null;
    expirationTime: string | null;
    lastViewedAt: string | null;
    createdAt: string;
    /**
     * The reason the offer was voided. Null for offers that have not been voided.
     */
    voidReason?: 'replaced' | 'candidate_declined' | 'other' | null;
    /**
     * Additional notes explaining why the offer was voided.
     */
    voidNotes?: string | null;
    /**
     * The offer's job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
  }

  export namespace Data {
    export interface Candidate {
      firstName: string;
      lastName: string;
      /**
       * An email with a reasonably valid regex (based on RFC 5321 atext characters)
       * @format email
       */
      email: string;
      contractorDetails: Candidate.ContractorDetails | null;
    }

    export namespace Candidate {
      export interface ContractorDetails {
        isBusiness: boolean;
        legalBusinessName: string | null;
      }
    }

    export interface Position {
      title: string;
      /**
       * @pattern ^\d{4}-\d{2}-\d{2}$
       */
      startDate: string;
      country:
        | 'AD'
        | 'AE'
        | 'AF'
        | 'AG'
        | 'AI'
        | 'AL'
        | 'AM'
        | 'AO'
        | 'AQ'
        | 'AR'
        | 'AS'
        | 'AT'
        | 'AU'
        | 'AW'
        | 'AX'
        | 'AZ'
        | 'BA'
        | 'BB'
        | 'BD'
        | 'BE'
        | 'BF'
        | 'BG'
        | 'BH'
        | 'BI'
        | 'BJ'
        | 'BL'
        | 'BM'
        | 'BN'
        | 'BO'
        | 'BQ'
        | 'BR'
        | 'BS'
        | 'BT'
        | 'BV'
        | 'BW'
        | 'BY'
        | 'BZ'
        | 'CA'
        | 'CC'
        | 'CD'
        | 'CF'
        | 'CG'
        | 'CH'
        | 'CI'
        | 'CK'
        | 'CL'
        | 'CM'
        | 'CN'
        | 'CO'
        | 'CR'
        | 'CU'
        | 'CV'
        | 'CW'
        | 'CX'
        | 'CY'
        | 'CZ'
        | 'DE'
        | 'DJ'
        | 'DK'
        | 'DM'
        | 'DO'
        | 'DZ'
        | 'EC'
        | 'EE'
        | 'EG'
        | 'EH'
        | 'ER'
        | 'ES'
        | 'ET'
        | 'FI'
        | 'FJ'
        | 'FK'
        | 'FM'
        | 'FO'
        | 'FR'
        | 'GA'
        | 'GB'
        | 'GD'
        | 'GE'
        | 'GF'
        | 'GG'
        | 'GH'
        | 'GI'
        | 'GL'
        | 'GM'
        | 'GN'
        | 'GP'
        | 'GQ'
        | 'GR'
        | 'GS'
        | 'GT'
        | 'GU'
        | 'GW'
        | 'GY'
        | 'HK'
        | 'HM'
        | 'HN'
        | 'HR'
        | 'HT'
        | 'HU'
        | 'ID'
        | 'IE'
        | 'IL'
        | 'IM'
        | 'IN'
        | 'IO'
        | 'IQ'
        | 'IR'
        | 'IS'
        | 'IT'
        | 'JE'
        | 'JM'
        | 'JO'
        | 'JP'
        | 'KE'
        | 'KG'
        | 'KH'
        | 'KI'
        | 'KM'
        | 'KN'
        | 'KP'
        | 'KR'
        | 'KW'
        | 'KY'
        | 'KZ'
        | 'LA'
        | 'LB'
        | 'LC'
        | 'LI'
        | 'LK'
        | 'LR'
        | 'LS'
        | 'LT'
        | 'LU'
        | 'LV'
        | 'LY'
        | 'MA'
        | 'MC'
        | 'MD'
        | 'ME'
        | 'MF'
        | 'MG'
        | 'MH'
        | 'MK'
        | 'ML'
        | 'MM'
        | 'MN'
        | 'MO'
        | 'MP'
        | 'MQ'
        | 'MR'
        | 'MS'
        | 'MT'
        | 'MU'
        | 'MV'
        | 'MW'
        | 'MX'
        | 'MY'
        | 'MZ'
        | 'NA'
        | 'NC'
        | 'NE'
        | 'NF'
        | 'NG'
        | 'NI'
        | 'NL'
        | 'NO'
        | 'NP'
        | 'NR'
        | 'NU'
        | 'NZ'
        | 'OM'
        | 'PA'
        | 'PE'
        | 'PF'
        | 'PG'
        | 'PH'
        | 'PK'
        | 'PL'
        | 'PM'
        | 'PN'
        | 'PR'
        | 'PS'
        | 'PT'
        | 'PW'
        | 'PY'
        | 'QA'
        | 'RE'
        | 'RO'
        | 'RS'
        | 'RU'
        | 'RW'
        | 'SA'
        | 'SB'
        | 'SC'
        | 'SD'
        | 'SE'
        | 'SG'
        | 'SH'
        | 'SI'
        | 'SJ'
        | 'SK'
        | 'SL'
        | 'SM'
        | 'SN'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SV'
        | 'SX'
        | 'SY'
        | 'SZ'
        | 'TC'
        | 'TD'
        | 'TF'
        | 'TG'
        | 'TH'
        | 'TJ'
        | 'TK'
        | 'TL'
        | 'TM'
        | 'TN'
        | 'TO'
        | 'TR'
        | 'TT'
        | 'TV'
        | 'TW'
        | 'TZ'
        | 'UA'
        | 'UG'
        | 'UM'
        | 'US'
        | 'UY'
        | 'UZ'
        | 'VA'
        | 'VC'
        | 'VE'
        | 'VG'
        | 'VI'
        | 'VN'
        | 'VU'
        | 'WF'
        | 'WS'
        | 'XK'
        | 'YE'
        | 'YT'
        | 'ZA'
        | 'ZM'
        | 'ZW';
      scopeOfWork: string | null;
    }

    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface Workplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
    }

    export interface Manager {
      /**
       * The id of the worker.
       * @pattern ^wrk_
       */
      id: string;
      name: string | null;
    }

    export interface Compensation {
      basePay: Compensation.BasePay;
      signOnBonus: Compensation.SignOnBonus | null;
      relocationBonus: Compensation.RelocationBonus | null;
      stock: Compensation.Stock | null;
    }

    export namespace Compensation {
      export interface BasePay {
        amount: BasePay.Amount;
        basis: 'year' | 'month' | 'week' | 'hour' | 'variable';
        type: 'fixed' | 'pay_as_you_go' | null;
        variableRate: BasePay.VariableRate | null;
      }

      export namespace BasePay {
        export interface Amount {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }

        export interface VariableRate {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }
      }

      export interface SignOnBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface RelocationBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface Stock {
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        options: number;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        vestingScheduleMonths: number | null;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        cliffMonths: number | null;
      }
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface OfferSentWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'offer.sent';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: OfferSentWebhookEvent.Data;
}

export namespace OfferSentWebhookEvent {
  export interface Data {
    /**
     * The tag of the offer.
     * @pattern ^offr_
     */
    id: string;
    status: 'draft' | 'sent' | 'accepted' | 'void' | 'expired';
    workerType: 'employee' | 'us_contractor' | 'global_contractor' | 'eor_employee';
    candidate: Data.Candidate;
    position: Data.Position;
    department: Data.Department | null;
    workplace: Data.Workplace | null;
    manager: Data.Manager | null;
    /**
     * Display name of the person or company that sent the offer. Null for offers not yet sent.
     */
    sentBy: string | null;
    compensation: Data.Compensation;
    /**
     * The candidate-facing offer portal URL. Null for offers that have not been sent.
     */
    offerUrl: string | null;
    expirationTime: string | null;
    lastViewedAt: string | null;
    createdAt: string;
    /**
     * The reason the offer was voided. Null for offers that have not been voided.
     */
    voidReason?: 'replaced' | 'candidate_declined' | 'other' | null;
    /**
     * Additional notes explaining why the offer was voided.
     */
    voidNotes?: string | null;
    /**
     * The offer's job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
  }

  export namespace Data {
    export interface Candidate {
      firstName: string;
      lastName: string;
      /**
       * An email with a reasonably valid regex (based on RFC 5321 atext characters)
       * @format email
       */
      email: string;
      contractorDetails: Candidate.ContractorDetails | null;
    }

    export namespace Candidate {
      export interface ContractorDetails {
        isBusiness: boolean;
        legalBusinessName: string | null;
      }
    }

    export interface Position {
      title: string;
      /**
       * @pattern ^\d{4}-\d{2}-\d{2}$
       */
      startDate: string;
      country:
        | 'AD'
        | 'AE'
        | 'AF'
        | 'AG'
        | 'AI'
        | 'AL'
        | 'AM'
        | 'AO'
        | 'AQ'
        | 'AR'
        | 'AS'
        | 'AT'
        | 'AU'
        | 'AW'
        | 'AX'
        | 'AZ'
        | 'BA'
        | 'BB'
        | 'BD'
        | 'BE'
        | 'BF'
        | 'BG'
        | 'BH'
        | 'BI'
        | 'BJ'
        | 'BL'
        | 'BM'
        | 'BN'
        | 'BO'
        | 'BQ'
        | 'BR'
        | 'BS'
        | 'BT'
        | 'BV'
        | 'BW'
        | 'BY'
        | 'BZ'
        | 'CA'
        | 'CC'
        | 'CD'
        | 'CF'
        | 'CG'
        | 'CH'
        | 'CI'
        | 'CK'
        | 'CL'
        | 'CM'
        | 'CN'
        | 'CO'
        | 'CR'
        | 'CU'
        | 'CV'
        | 'CW'
        | 'CX'
        | 'CY'
        | 'CZ'
        | 'DE'
        | 'DJ'
        | 'DK'
        | 'DM'
        | 'DO'
        | 'DZ'
        | 'EC'
        | 'EE'
        | 'EG'
        | 'EH'
        | 'ER'
        | 'ES'
        | 'ET'
        | 'FI'
        | 'FJ'
        | 'FK'
        | 'FM'
        | 'FO'
        | 'FR'
        | 'GA'
        | 'GB'
        | 'GD'
        | 'GE'
        | 'GF'
        | 'GG'
        | 'GH'
        | 'GI'
        | 'GL'
        | 'GM'
        | 'GN'
        | 'GP'
        | 'GQ'
        | 'GR'
        | 'GS'
        | 'GT'
        | 'GU'
        | 'GW'
        | 'GY'
        | 'HK'
        | 'HM'
        | 'HN'
        | 'HR'
        | 'HT'
        | 'HU'
        | 'ID'
        | 'IE'
        | 'IL'
        | 'IM'
        | 'IN'
        | 'IO'
        | 'IQ'
        | 'IR'
        | 'IS'
        | 'IT'
        | 'JE'
        | 'JM'
        | 'JO'
        | 'JP'
        | 'KE'
        | 'KG'
        | 'KH'
        | 'KI'
        | 'KM'
        | 'KN'
        | 'KP'
        | 'KR'
        | 'KW'
        | 'KY'
        | 'KZ'
        | 'LA'
        | 'LB'
        | 'LC'
        | 'LI'
        | 'LK'
        | 'LR'
        | 'LS'
        | 'LT'
        | 'LU'
        | 'LV'
        | 'LY'
        | 'MA'
        | 'MC'
        | 'MD'
        | 'ME'
        | 'MF'
        | 'MG'
        | 'MH'
        | 'MK'
        | 'ML'
        | 'MM'
        | 'MN'
        | 'MO'
        | 'MP'
        | 'MQ'
        | 'MR'
        | 'MS'
        | 'MT'
        | 'MU'
        | 'MV'
        | 'MW'
        | 'MX'
        | 'MY'
        | 'MZ'
        | 'NA'
        | 'NC'
        | 'NE'
        | 'NF'
        | 'NG'
        | 'NI'
        | 'NL'
        | 'NO'
        | 'NP'
        | 'NR'
        | 'NU'
        | 'NZ'
        | 'OM'
        | 'PA'
        | 'PE'
        | 'PF'
        | 'PG'
        | 'PH'
        | 'PK'
        | 'PL'
        | 'PM'
        | 'PN'
        | 'PR'
        | 'PS'
        | 'PT'
        | 'PW'
        | 'PY'
        | 'QA'
        | 'RE'
        | 'RO'
        | 'RS'
        | 'RU'
        | 'RW'
        | 'SA'
        | 'SB'
        | 'SC'
        | 'SD'
        | 'SE'
        | 'SG'
        | 'SH'
        | 'SI'
        | 'SJ'
        | 'SK'
        | 'SL'
        | 'SM'
        | 'SN'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SV'
        | 'SX'
        | 'SY'
        | 'SZ'
        | 'TC'
        | 'TD'
        | 'TF'
        | 'TG'
        | 'TH'
        | 'TJ'
        | 'TK'
        | 'TL'
        | 'TM'
        | 'TN'
        | 'TO'
        | 'TR'
        | 'TT'
        | 'TV'
        | 'TW'
        | 'TZ'
        | 'UA'
        | 'UG'
        | 'UM'
        | 'US'
        | 'UY'
        | 'UZ'
        | 'VA'
        | 'VC'
        | 'VE'
        | 'VG'
        | 'VI'
        | 'VN'
        | 'VU'
        | 'WF'
        | 'WS'
        | 'XK'
        | 'YE'
        | 'YT'
        | 'ZA'
        | 'ZM'
        | 'ZW';
      scopeOfWork: string | null;
    }

    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface Workplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
    }

    export interface Manager {
      /**
       * The id of the worker.
       * @pattern ^wrk_
       */
      id: string;
      name: string | null;
    }

    export interface Compensation {
      basePay: Compensation.BasePay;
      signOnBonus: Compensation.SignOnBonus | null;
      relocationBonus: Compensation.RelocationBonus | null;
      stock: Compensation.Stock | null;
    }

    export namespace Compensation {
      export interface BasePay {
        amount: BasePay.Amount;
        basis: 'year' | 'month' | 'week' | 'hour' | 'variable';
        type: 'fixed' | 'pay_as_you_go' | null;
        variableRate: BasePay.VariableRate | null;
      }

      export namespace BasePay {
        export interface Amount {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }

        export interface VariableRate {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }
      }

      export interface SignOnBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface RelocationBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface Stock {
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        options: number;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        vestingScheduleMonths: number | null;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        cliffMonths: number | null;
      }
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface OfferViewedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'offer.viewed';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: OfferViewedWebhookEvent.Data;
}

export namespace OfferViewedWebhookEvent {
  export interface Data {
    /**
     * The tag of the offer.
     * @pattern ^offr_
     */
    id: string;
    status: 'draft' | 'sent' | 'accepted' | 'void' | 'expired';
    workerType: 'employee' | 'us_contractor' | 'global_contractor' | 'eor_employee';
    candidate: Data.Candidate;
    position: Data.Position;
    department: Data.Department | null;
    workplace: Data.Workplace | null;
    manager: Data.Manager | null;
    /**
     * Display name of the person or company that sent the offer. Null for offers not yet sent.
     */
    sentBy: string | null;
    compensation: Data.Compensation;
    /**
     * The candidate-facing offer portal URL. Null for offers that have not been sent.
     */
    offerUrl: string | null;
    expirationTime: string | null;
    lastViewedAt: string | null;
    createdAt: string;
    /**
     * The reason the offer was voided. Null for offers that have not been voided.
     */
    voidReason?: 'replaced' | 'candidate_declined' | 'other' | null;
    /**
     * Additional notes explaining why the offer was voided.
     */
    voidNotes?: string | null;
    /**
     * The offer's job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
  }

  export namespace Data {
    export interface Candidate {
      firstName: string;
      lastName: string;
      /**
       * An email with a reasonably valid regex (based on RFC 5321 atext characters)
       * @format email
       */
      email: string;
      contractorDetails: Candidate.ContractorDetails | null;
    }

    export namespace Candidate {
      export interface ContractorDetails {
        isBusiness: boolean;
        legalBusinessName: string | null;
      }
    }

    export interface Position {
      title: string;
      /**
       * @pattern ^\d{4}-\d{2}-\d{2}$
       */
      startDate: string;
      country:
        | 'AD'
        | 'AE'
        | 'AF'
        | 'AG'
        | 'AI'
        | 'AL'
        | 'AM'
        | 'AO'
        | 'AQ'
        | 'AR'
        | 'AS'
        | 'AT'
        | 'AU'
        | 'AW'
        | 'AX'
        | 'AZ'
        | 'BA'
        | 'BB'
        | 'BD'
        | 'BE'
        | 'BF'
        | 'BG'
        | 'BH'
        | 'BI'
        | 'BJ'
        | 'BL'
        | 'BM'
        | 'BN'
        | 'BO'
        | 'BQ'
        | 'BR'
        | 'BS'
        | 'BT'
        | 'BV'
        | 'BW'
        | 'BY'
        | 'BZ'
        | 'CA'
        | 'CC'
        | 'CD'
        | 'CF'
        | 'CG'
        | 'CH'
        | 'CI'
        | 'CK'
        | 'CL'
        | 'CM'
        | 'CN'
        | 'CO'
        | 'CR'
        | 'CU'
        | 'CV'
        | 'CW'
        | 'CX'
        | 'CY'
        | 'CZ'
        | 'DE'
        | 'DJ'
        | 'DK'
        | 'DM'
        | 'DO'
        | 'DZ'
        | 'EC'
        | 'EE'
        | 'EG'
        | 'EH'
        | 'ER'
        | 'ES'
        | 'ET'
        | 'FI'
        | 'FJ'
        | 'FK'
        | 'FM'
        | 'FO'
        | 'FR'
        | 'GA'
        | 'GB'
        | 'GD'
        | 'GE'
        | 'GF'
        | 'GG'
        | 'GH'
        | 'GI'
        | 'GL'
        | 'GM'
        | 'GN'
        | 'GP'
        | 'GQ'
        | 'GR'
        | 'GS'
        | 'GT'
        | 'GU'
        | 'GW'
        | 'GY'
        | 'HK'
        | 'HM'
        | 'HN'
        | 'HR'
        | 'HT'
        | 'HU'
        | 'ID'
        | 'IE'
        | 'IL'
        | 'IM'
        | 'IN'
        | 'IO'
        | 'IQ'
        | 'IR'
        | 'IS'
        | 'IT'
        | 'JE'
        | 'JM'
        | 'JO'
        | 'JP'
        | 'KE'
        | 'KG'
        | 'KH'
        | 'KI'
        | 'KM'
        | 'KN'
        | 'KP'
        | 'KR'
        | 'KW'
        | 'KY'
        | 'KZ'
        | 'LA'
        | 'LB'
        | 'LC'
        | 'LI'
        | 'LK'
        | 'LR'
        | 'LS'
        | 'LT'
        | 'LU'
        | 'LV'
        | 'LY'
        | 'MA'
        | 'MC'
        | 'MD'
        | 'ME'
        | 'MF'
        | 'MG'
        | 'MH'
        | 'MK'
        | 'ML'
        | 'MM'
        | 'MN'
        | 'MO'
        | 'MP'
        | 'MQ'
        | 'MR'
        | 'MS'
        | 'MT'
        | 'MU'
        | 'MV'
        | 'MW'
        | 'MX'
        | 'MY'
        | 'MZ'
        | 'NA'
        | 'NC'
        | 'NE'
        | 'NF'
        | 'NG'
        | 'NI'
        | 'NL'
        | 'NO'
        | 'NP'
        | 'NR'
        | 'NU'
        | 'NZ'
        | 'OM'
        | 'PA'
        | 'PE'
        | 'PF'
        | 'PG'
        | 'PH'
        | 'PK'
        | 'PL'
        | 'PM'
        | 'PN'
        | 'PR'
        | 'PS'
        | 'PT'
        | 'PW'
        | 'PY'
        | 'QA'
        | 'RE'
        | 'RO'
        | 'RS'
        | 'RU'
        | 'RW'
        | 'SA'
        | 'SB'
        | 'SC'
        | 'SD'
        | 'SE'
        | 'SG'
        | 'SH'
        | 'SI'
        | 'SJ'
        | 'SK'
        | 'SL'
        | 'SM'
        | 'SN'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SV'
        | 'SX'
        | 'SY'
        | 'SZ'
        | 'TC'
        | 'TD'
        | 'TF'
        | 'TG'
        | 'TH'
        | 'TJ'
        | 'TK'
        | 'TL'
        | 'TM'
        | 'TN'
        | 'TO'
        | 'TR'
        | 'TT'
        | 'TV'
        | 'TW'
        | 'TZ'
        | 'UA'
        | 'UG'
        | 'UM'
        | 'US'
        | 'UY'
        | 'UZ'
        | 'VA'
        | 'VC'
        | 'VE'
        | 'VG'
        | 'VI'
        | 'VN'
        | 'VU'
        | 'WF'
        | 'WS'
        | 'XK'
        | 'YE'
        | 'YT'
        | 'ZA'
        | 'ZM'
        | 'ZW';
      scopeOfWork: string | null;
    }

    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface Workplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
    }

    export interface Manager {
      /**
       * The id of the worker.
       * @pattern ^wrk_
       */
      id: string;
      name: string | null;
    }

    export interface Compensation {
      basePay: Compensation.BasePay;
      signOnBonus: Compensation.SignOnBonus | null;
      relocationBonus: Compensation.RelocationBonus | null;
      stock: Compensation.Stock | null;
    }

    export namespace Compensation {
      export interface BasePay {
        amount: BasePay.Amount;
        basis: 'year' | 'month' | 'week' | 'hour' | 'variable';
        type: 'fixed' | 'pay_as_you_go' | null;
        variableRate: BasePay.VariableRate | null;
      }

      export namespace BasePay {
        export interface Amount {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }

        export interface VariableRate {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }
      }

      export interface SignOnBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface RelocationBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface Stock {
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        options: number;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        vestingScheduleMonths: number | null;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        cliffMonths: number | null;
      }
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface OfferAcceptedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'offer.accepted';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: OfferAcceptedWebhookEvent.Data;
}

export namespace OfferAcceptedWebhookEvent {
  export interface Data {
    /**
     * The tag of the offer.
     * @pattern ^offr_
     */
    id: string;
    status: 'draft' | 'sent' | 'accepted' | 'void' | 'expired';
    workerType: 'employee' | 'us_contractor' | 'global_contractor' | 'eor_employee';
    candidate: Data.Candidate;
    position: Data.Position;
    department: Data.Department | null;
    workplace: Data.Workplace | null;
    manager: Data.Manager | null;
    /**
     * Display name of the person or company that sent the offer. Null for offers not yet sent.
     */
    sentBy: string | null;
    compensation: Data.Compensation;
    /**
     * The candidate-facing offer portal URL. Null for offers that have not been sent.
     */
    offerUrl: string | null;
    expirationTime: string | null;
    lastViewedAt: string | null;
    createdAt: string;
    /**
     * The reason the offer was voided. Null for offers that have not been voided.
     */
    voidReason?: 'replaced' | 'candidate_declined' | 'other' | null;
    /**
     * Additional notes explaining why the offer was voided.
     */
    voidNotes?: string | null;
    /**
     * The offer's job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
  }

  export namespace Data {
    export interface Candidate {
      firstName: string;
      lastName: string;
      /**
       * An email with a reasonably valid regex (based on RFC 5321 atext characters)
       * @format email
       */
      email: string;
      contractorDetails: Candidate.ContractorDetails | null;
    }

    export namespace Candidate {
      export interface ContractorDetails {
        isBusiness: boolean;
        legalBusinessName: string | null;
      }
    }

    export interface Position {
      title: string;
      /**
       * @pattern ^\d{4}-\d{2}-\d{2}$
       */
      startDate: string;
      country:
        | 'AD'
        | 'AE'
        | 'AF'
        | 'AG'
        | 'AI'
        | 'AL'
        | 'AM'
        | 'AO'
        | 'AQ'
        | 'AR'
        | 'AS'
        | 'AT'
        | 'AU'
        | 'AW'
        | 'AX'
        | 'AZ'
        | 'BA'
        | 'BB'
        | 'BD'
        | 'BE'
        | 'BF'
        | 'BG'
        | 'BH'
        | 'BI'
        | 'BJ'
        | 'BL'
        | 'BM'
        | 'BN'
        | 'BO'
        | 'BQ'
        | 'BR'
        | 'BS'
        | 'BT'
        | 'BV'
        | 'BW'
        | 'BY'
        | 'BZ'
        | 'CA'
        | 'CC'
        | 'CD'
        | 'CF'
        | 'CG'
        | 'CH'
        | 'CI'
        | 'CK'
        | 'CL'
        | 'CM'
        | 'CN'
        | 'CO'
        | 'CR'
        | 'CU'
        | 'CV'
        | 'CW'
        | 'CX'
        | 'CY'
        | 'CZ'
        | 'DE'
        | 'DJ'
        | 'DK'
        | 'DM'
        | 'DO'
        | 'DZ'
        | 'EC'
        | 'EE'
        | 'EG'
        | 'EH'
        | 'ER'
        | 'ES'
        | 'ET'
        | 'FI'
        | 'FJ'
        | 'FK'
        | 'FM'
        | 'FO'
        | 'FR'
        | 'GA'
        | 'GB'
        | 'GD'
        | 'GE'
        | 'GF'
        | 'GG'
        | 'GH'
        | 'GI'
        | 'GL'
        | 'GM'
        | 'GN'
        | 'GP'
        | 'GQ'
        | 'GR'
        | 'GS'
        | 'GT'
        | 'GU'
        | 'GW'
        | 'GY'
        | 'HK'
        | 'HM'
        | 'HN'
        | 'HR'
        | 'HT'
        | 'HU'
        | 'ID'
        | 'IE'
        | 'IL'
        | 'IM'
        | 'IN'
        | 'IO'
        | 'IQ'
        | 'IR'
        | 'IS'
        | 'IT'
        | 'JE'
        | 'JM'
        | 'JO'
        | 'JP'
        | 'KE'
        | 'KG'
        | 'KH'
        | 'KI'
        | 'KM'
        | 'KN'
        | 'KP'
        | 'KR'
        | 'KW'
        | 'KY'
        | 'KZ'
        | 'LA'
        | 'LB'
        | 'LC'
        | 'LI'
        | 'LK'
        | 'LR'
        | 'LS'
        | 'LT'
        | 'LU'
        | 'LV'
        | 'LY'
        | 'MA'
        | 'MC'
        | 'MD'
        | 'ME'
        | 'MF'
        | 'MG'
        | 'MH'
        | 'MK'
        | 'ML'
        | 'MM'
        | 'MN'
        | 'MO'
        | 'MP'
        | 'MQ'
        | 'MR'
        | 'MS'
        | 'MT'
        | 'MU'
        | 'MV'
        | 'MW'
        | 'MX'
        | 'MY'
        | 'MZ'
        | 'NA'
        | 'NC'
        | 'NE'
        | 'NF'
        | 'NG'
        | 'NI'
        | 'NL'
        | 'NO'
        | 'NP'
        | 'NR'
        | 'NU'
        | 'NZ'
        | 'OM'
        | 'PA'
        | 'PE'
        | 'PF'
        | 'PG'
        | 'PH'
        | 'PK'
        | 'PL'
        | 'PM'
        | 'PN'
        | 'PR'
        | 'PS'
        | 'PT'
        | 'PW'
        | 'PY'
        | 'QA'
        | 'RE'
        | 'RO'
        | 'RS'
        | 'RU'
        | 'RW'
        | 'SA'
        | 'SB'
        | 'SC'
        | 'SD'
        | 'SE'
        | 'SG'
        | 'SH'
        | 'SI'
        | 'SJ'
        | 'SK'
        | 'SL'
        | 'SM'
        | 'SN'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SV'
        | 'SX'
        | 'SY'
        | 'SZ'
        | 'TC'
        | 'TD'
        | 'TF'
        | 'TG'
        | 'TH'
        | 'TJ'
        | 'TK'
        | 'TL'
        | 'TM'
        | 'TN'
        | 'TO'
        | 'TR'
        | 'TT'
        | 'TV'
        | 'TW'
        | 'TZ'
        | 'UA'
        | 'UG'
        | 'UM'
        | 'US'
        | 'UY'
        | 'UZ'
        | 'VA'
        | 'VC'
        | 'VE'
        | 'VG'
        | 'VI'
        | 'VN'
        | 'VU'
        | 'WF'
        | 'WS'
        | 'XK'
        | 'YE'
        | 'YT'
        | 'ZA'
        | 'ZM'
        | 'ZW';
      scopeOfWork: string | null;
    }

    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface Workplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
    }

    export interface Manager {
      /**
       * The id of the worker.
       * @pattern ^wrk_
       */
      id: string;
      name: string | null;
    }

    export interface Compensation {
      basePay: Compensation.BasePay;
      signOnBonus: Compensation.SignOnBonus | null;
      relocationBonus: Compensation.RelocationBonus | null;
      stock: Compensation.Stock | null;
    }

    export namespace Compensation {
      export interface BasePay {
        amount: BasePay.Amount;
        basis: 'year' | 'month' | 'week' | 'hour' | 'variable';
        type: 'fixed' | 'pay_as_you_go' | null;
        variableRate: BasePay.VariableRate | null;
      }

      export namespace BasePay {
        export interface Amount {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }

        export interface VariableRate {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }
      }

      export interface SignOnBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface RelocationBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface Stock {
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        options: number;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        vestingScheduleMonths: number | null;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        cliffMonths: number | null;
      }
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface OfferVoidedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'offer.voided';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: OfferVoidedWebhookEvent.Data;
}

export namespace OfferVoidedWebhookEvent {
  export interface Data {
    /**
     * The tag of the offer.
     * @pattern ^offr_
     */
    id: string;
    status: 'draft' | 'sent' | 'accepted' | 'void' | 'expired';
    workerType: 'employee' | 'us_contractor' | 'global_contractor' | 'eor_employee';
    candidate: Data.Candidate;
    position: Data.Position;
    department: Data.Department | null;
    workplace: Data.Workplace | null;
    manager: Data.Manager | null;
    /**
     * Display name of the person or company that sent the offer. Null for offers not yet sent.
     */
    sentBy: string | null;
    compensation: Data.Compensation;
    /**
     * The candidate-facing offer portal URL. Null for offers that have not been sent.
     */
    offerUrl: string | null;
    expirationTime: string | null;
    lastViewedAt: string | null;
    createdAt: string;
    /**
     * The reason the offer was voided. Null for offers that have not been voided.
     */
    voidReason?: 'replaced' | 'candidate_declined' | 'other' | null;
    /**
     * Additional notes explaining why the offer was voided.
     */
    voidNotes?: string | null;
    /**
     * The offer's job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
  }

  export namespace Data {
    export interface Candidate {
      firstName: string;
      lastName: string;
      /**
       * An email with a reasonably valid regex (based on RFC 5321 atext characters)
       * @format email
       */
      email: string;
      contractorDetails: Candidate.ContractorDetails | null;
    }

    export namespace Candidate {
      export interface ContractorDetails {
        isBusiness: boolean;
        legalBusinessName: string | null;
      }
    }

    export interface Position {
      title: string;
      /**
       * @pattern ^\d{4}-\d{2}-\d{2}$
       */
      startDate: string;
      country:
        | 'AD'
        | 'AE'
        | 'AF'
        | 'AG'
        | 'AI'
        | 'AL'
        | 'AM'
        | 'AO'
        | 'AQ'
        | 'AR'
        | 'AS'
        | 'AT'
        | 'AU'
        | 'AW'
        | 'AX'
        | 'AZ'
        | 'BA'
        | 'BB'
        | 'BD'
        | 'BE'
        | 'BF'
        | 'BG'
        | 'BH'
        | 'BI'
        | 'BJ'
        | 'BL'
        | 'BM'
        | 'BN'
        | 'BO'
        | 'BQ'
        | 'BR'
        | 'BS'
        | 'BT'
        | 'BV'
        | 'BW'
        | 'BY'
        | 'BZ'
        | 'CA'
        | 'CC'
        | 'CD'
        | 'CF'
        | 'CG'
        | 'CH'
        | 'CI'
        | 'CK'
        | 'CL'
        | 'CM'
        | 'CN'
        | 'CO'
        | 'CR'
        | 'CU'
        | 'CV'
        | 'CW'
        | 'CX'
        | 'CY'
        | 'CZ'
        | 'DE'
        | 'DJ'
        | 'DK'
        | 'DM'
        | 'DO'
        | 'DZ'
        | 'EC'
        | 'EE'
        | 'EG'
        | 'EH'
        | 'ER'
        | 'ES'
        | 'ET'
        | 'FI'
        | 'FJ'
        | 'FK'
        | 'FM'
        | 'FO'
        | 'FR'
        | 'GA'
        | 'GB'
        | 'GD'
        | 'GE'
        | 'GF'
        | 'GG'
        | 'GH'
        | 'GI'
        | 'GL'
        | 'GM'
        | 'GN'
        | 'GP'
        | 'GQ'
        | 'GR'
        | 'GS'
        | 'GT'
        | 'GU'
        | 'GW'
        | 'GY'
        | 'HK'
        | 'HM'
        | 'HN'
        | 'HR'
        | 'HT'
        | 'HU'
        | 'ID'
        | 'IE'
        | 'IL'
        | 'IM'
        | 'IN'
        | 'IO'
        | 'IQ'
        | 'IR'
        | 'IS'
        | 'IT'
        | 'JE'
        | 'JM'
        | 'JO'
        | 'JP'
        | 'KE'
        | 'KG'
        | 'KH'
        | 'KI'
        | 'KM'
        | 'KN'
        | 'KP'
        | 'KR'
        | 'KW'
        | 'KY'
        | 'KZ'
        | 'LA'
        | 'LB'
        | 'LC'
        | 'LI'
        | 'LK'
        | 'LR'
        | 'LS'
        | 'LT'
        | 'LU'
        | 'LV'
        | 'LY'
        | 'MA'
        | 'MC'
        | 'MD'
        | 'ME'
        | 'MF'
        | 'MG'
        | 'MH'
        | 'MK'
        | 'ML'
        | 'MM'
        | 'MN'
        | 'MO'
        | 'MP'
        | 'MQ'
        | 'MR'
        | 'MS'
        | 'MT'
        | 'MU'
        | 'MV'
        | 'MW'
        | 'MX'
        | 'MY'
        | 'MZ'
        | 'NA'
        | 'NC'
        | 'NE'
        | 'NF'
        | 'NG'
        | 'NI'
        | 'NL'
        | 'NO'
        | 'NP'
        | 'NR'
        | 'NU'
        | 'NZ'
        | 'OM'
        | 'PA'
        | 'PE'
        | 'PF'
        | 'PG'
        | 'PH'
        | 'PK'
        | 'PL'
        | 'PM'
        | 'PN'
        | 'PR'
        | 'PS'
        | 'PT'
        | 'PW'
        | 'PY'
        | 'QA'
        | 'RE'
        | 'RO'
        | 'RS'
        | 'RU'
        | 'RW'
        | 'SA'
        | 'SB'
        | 'SC'
        | 'SD'
        | 'SE'
        | 'SG'
        | 'SH'
        | 'SI'
        | 'SJ'
        | 'SK'
        | 'SL'
        | 'SM'
        | 'SN'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SV'
        | 'SX'
        | 'SY'
        | 'SZ'
        | 'TC'
        | 'TD'
        | 'TF'
        | 'TG'
        | 'TH'
        | 'TJ'
        | 'TK'
        | 'TL'
        | 'TM'
        | 'TN'
        | 'TO'
        | 'TR'
        | 'TT'
        | 'TV'
        | 'TW'
        | 'TZ'
        | 'UA'
        | 'UG'
        | 'UM'
        | 'US'
        | 'UY'
        | 'UZ'
        | 'VA'
        | 'VC'
        | 'VE'
        | 'VG'
        | 'VI'
        | 'VN'
        | 'VU'
        | 'WF'
        | 'WS'
        | 'XK'
        | 'YE'
        | 'YT'
        | 'ZA'
        | 'ZM'
        | 'ZW';
      scopeOfWork: string | null;
    }

    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface Workplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
    }

    export interface Manager {
      /**
       * The id of the worker.
       * @pattern ^wrk_
       */
      id: string;
      name: string | null;
    }

    export interface Compensation {
      basePay: Compensation.BasePay;
      signOnBonus: Compensation.SignOnBonus | null;
      relocationBonus: Compensation.RelocationBonus | null;
      stock: Compensation.Stock | null;
    }

    export namespace Compensation {
      export interface BasePay {
        amount: BasePay.Amount;
        basis: 'year' | 'month' | 'week' | 'hour' | 'variable';
        type: 'fixed' | 'pay_as_you_go' | null;
        variableRate: BasePay.VariableRate | null;
      }

      export namespace BasePay {
        export interface Amount {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }

        export interface VariableRate {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }
      }

      export interface SignOnBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface RelocationBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface Stock {
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        options: number;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        vestingScheduleMonths: number | null;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        cliffMonths: number | null;
      }
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface OfferExpiredWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'offer.expired';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: OfferExpiredWebhookEvent.Data;
}

export namespace OfferExpiredWebhookEvent {
  export interface Data {
    /**
     * The tag of the offer.
     * @pattern ^offr_
     */
    id: string;
    status: 'draft' | 'sent' | 'accepted' | 'void' | 'expired';
    workerType: 'employee' | 'us_contractor' | 'global_contractor' | 'eor_employee';
    candidate: Data.Candidate;
    position: Data.Position;
    department: Data.Department | null;
    workplace: Data.Workplace | null;
    manager: Data.Manager | null;
    /**
     * Display name of the person or company that sent the offer. Null for offers not yet sent.
     */
    sentBy: string | null;
    compensation: Data.Compensation;
    /**
     * The candidate-facing offer portal URL. Null for offers that have not been sent.
     */
    offerUrl: string | null;
    expirationTime: string | null;
    lastViewedAt: string | null;
    createdAt: string;
    /**
     * The reason the offer was voided. Null for offers that have not been voided.
     */
    voidReason?: 'replaced' | 'candidate_declined' | 'other' | null;
    /**
     * Additional notes explaining why the offer was voided.
     */
    voidNotes?: string | null;
    /**
     * The offer's job level, or null if unassigned. Omitted when job levels are not enabled.
     */
    level?: Data.Level | null;
  }

  export namespace Data {
    export interface Candidate {
      firstName: string;
      lastName: string;
      /**
       * An email with a reasonably valid regex (based on RFC 5321 atext characters)
       * @format email
       */
      email: string;
      contractorDetails: Candidate.ContractorDetails | null;
    }

    export namespace Candidate {
      export interface ContractorDetails {
        isBusiness: boolean;
        legalBusinessName: string | null;
      }
    }

    export interface Position {
      title: string;
      /**
       * @pattern ^\d{4}-\d{2}-\d{2}$
       */
      startDate: string;
      country:
        | 'AD'
        | 'AE'
        | 'AF'
        | 'AG'
        | 'AI'
        | 'AL'
        | 'AM'
        | 'AO'
        | 'AQ'
        | 'AR'
        | 'AS'
        | 'AT'
        | 'AU'
        | 'AW'
        | 'AX'
        | 'AZ'
        | 'BA'
        | 'BB'
        | 'BD'
        | 'BE'
        | 'BF'
        | 'BG'
        | 'BH'
        | 'BI'
        | 'BJ'
        | 'BL'
        | 'BM'
        | 'BN'
        | 'BO'
        | 'BQ'
        | 'BR'
        | 'BS'
        | 'BT'
        | 'BV'
        | 'BW'
        | 'BY'
        | 'BZ'
        | 'CA'
        | 'CC'
        | 'CD'
        | 'CF'
        | 'CG'
        | 'CH'
        | 'CI'
        | 'CK'
        | 'CL'
        | 'CM'
        | 'CN'
        | 'CO'
        | 'CR'
        | 'CU'
        | 'CV'
        | 'CW'
        | 'CX'
        | 'CY'
        | 'CZ'
        | 'DE'
        | 'DJ'
        | 'DK'
        | 'DM'
        | 'DO'
        | 'DZ'
        | 'EC'
        | 'EE'
        | 'EG'
        | 'EH'
        | 'ER'
        | 'ES'
        | 'ET'
        | 'FI'
        | 'FJ'
        | 'FK'
        | 'FM'
        | 'FO'
        | 'FR'
        | 'GA'
        | 'GB'
        | 'GD'
        | 'GE'
        | 'GF'
        | 'GG'
        | 'GH'
        | 'GI'
        | 'GL'
        | 'GM'
        | 'GN'
        | 'GP'
        | 'GQ'
        | 'GR'
        | 'GS'
        | 'GT'
        | 'GU'
        | 'GW'
        | 'GY'
        | 'HK'
        | 'HM'
        | 'HN'
        | 'HR'
        | 'HT'
        | 'HU'
        | 'ID'
        | 'IE'
        | 'IL'
        | 'IM'
        | 'IN'
        | 'IO'
        | 'IQ'
        | 'IR'
        | 'IS'
        | 'IT'
        | 'JE'
        | 'JM'
        | 'JO'
        | 'JP'
        | 'KE'
        | 'KG'
        | 'KH'
        | 'KI'
        | 'KM'
        | 'KN'
        | 'KP'
        | 'KR'
        | 'KW'
        | 'KY'
        | 'KZ'
        | 'LA'
        | 'LB'
        | 'LC'
        | 'LI'
        | 'LK'
        | 'LR'
        | 'LS'
        | 'LT'
        | 'LU'
        | 'LV'
        | 'LY'
        | 'MA'
        | 'MC'
        | 'MD'
        | 'ME'
        | 'MF'
        | 'MG'
        | 'MH'
        | 'MK'
        | 'ML'
        | 'MM'
        | 'MN'
        | 'MO'
        | 'MP'
        | 'MQ'
        | 'MR'
        | 'MS'
        | 'MT'
        | 'MU'
        | 'MV'
        | 'MW'
        | 'MX'
        | 'MY'
        | 'MZ'
        | 'NA'
        | 'NC'
        | 'NE'
        | 'NF'
        | 'NG'
        | 'NI'
        | 'NL'
        | 'NO'
        | 'NP'
        | 'NR'
        | 'NU'
        | 'NZ'
        | 'OM'
        | 'PA'
        | 'PE'
        | 'PF'
        | 'PG'
        | 'PH'
        | 'PK'
        | 'PL'
        | 'PM'
        | 'PN'
        | 'PR'
        | 'PS'
        | 'PT'
        | 'PW'
        | 'PY'
        | 'QA'
        | 'RE'
        | 'RO'
        | 'RS'
        | 'RU'
        | 'RW'
        | 'SA'
        | 'SB'
        | 'SC'
        | 'SD'
        | 'SE'
        | 'SG'
        | 'SH'
        | 'SI'
        | 'SJ'
        | 'SK'
        | 'SL'
        | 'SM'
        | 'SN'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SV'
        | 'SX'
        | 'SY'
        | 'SZ'
        | 'TC'
        | 'TD'
        | 'TF'
        | 'TG'
        | 'TH'
        | 'TJ'
        | 'TK'
        | 'TL'
        | 'TM'
        | 'TN'
        | 'TO'
        | 'TR'
        | 'TT'
        | 'TV'
        | 'TW'
        | 'TZ'
        | 'UA'
        | 'UG'
        | 'UM'
        | 'US'
        | 'UY'
        | 'UZ'
        | 'VA'
        | 'VC'
        | 'VE'
        | 'VG'
        | 'VI'
        | 'VN'
        | 'VU'
        | 'WF'
        | 'WS'
        | 'XK'
        | 'YE'
        | 'YT'
        | 'ZA'
        | 'ZM'
        | 'ZW';
      scopeOfWork: string | null;
    }

    export interface Department {
      /**
       * The unique public id of the department
       * @pattern ^dpt_
       */
      id: string;
      name: string;
    }

    export interface Workplace {
      /**
       * Public workplace identifier
       * @pattern ^wkp_
       */
      id: string;
      name: string;
    }

    export interface Manager {
      /**
       * The id of the worker.
       * @pattern ^wrk_
       */
      id: string;
      name: string | null;
    }

    export interface Compensation {
      basePay: Compensation.BasePay;
      signOnBonus: Compensation.SignOnBonus | null;
      relocationBonus: Compensation.RelocationBonus | null;
      stock: Compensation.Stock | null;
    }

    export namespace Compensation {
      export interface BasePay {
        amount: BasePay.Amount;
        basis: 'year' | 'month' | 'week' | 'hour' | 'variable';
        type: 'fixed' | 'pay_as_you_go' | null;
        variableRate: BasePay.VariableRate | null;
      }

      export namespace BasePay {
        export interface Amount {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }

        export interface VariableRate {
          /**
           * minor units — cents, e.g. 2345 for $23.45
           * @minimum 0
           * @maximum 9007199254740991
           */
          amount: number;
          currency:
            | 'AED'
            | 'AFN'
            | 'ALL'
            | 'AMD'
            | 'ANG'
            | 'AOA'
            | 'ARS'
            | 'AUD'
            | 'AWG'
            | 'AZN'
            | 'BAM'
            | 'BBD'
            | 'BDT'
            | 'BGN'
            | 'BHD'
            | 'BIF'
            | 'BMD'
            | 'BND'
            | 'BOB'
            | 'BRL'
            | 'BSD'
            | 'BTN'
            | 'BWP'
            | 'BYN'
            | 'BZD'
            | 'CAD'
            | 'CDF'
            | 'CHF'
            | 'CLP'
            | 'CNY'
            | 'COP'
            | 'CRC'
            | 'CUC'
            | 'CUP'
            | 'CVE'
            | 'CZK'
            | 'DJF'
            | 'DKK'
            | 'DOP'
            | 'DZD'
            | 'EGP'
            | 'ERN'
            | 'ETB'
            | 'EUR'
            | 'FJD'
            | 'FKP'
            | 'GBP'
            | 'GEL'
            | 'GHS'
            | 'GIP'
            | 'GMD'
            | 'GNF'
            | 'GTQ'
            | 'GYD'
            | 'HKD'
            | 'HNL'
            | 'HRK'
            | 'HTG'
            | 'HUF'
            | 'IDR'
            | 'ILS'
            | 'INR'
            | 'IQD'
            | 'IRR'
            | 'ISK'
            | 'JMD'
            | 'JOD'
            | 'JPY'
            | 'KES'
            | 'KGS'
            | 'KHR'
            | 'KMF'
            | 'KPW'
            | 'KRW'
            | 'KWD'
            | 'KYD'
            | 'KZT'
            | 'LAK'
            | 'LBP'
            | 'LKR'
            | 'LRD'
            | 'LSL'
            | 'LYD'
            | 'MAD'
            | 'MDL'
            | 'MGA'
            | 'MKD'
            | 'MMK'
            | 'MNT'
            | 'MOP'
            | 'MRU'
            | 'MUR'
            | 'MVR'
            | 'MWK'
            | 'MXN'
            | 'MYR'
            | 'MZN'
            | 'NAD'
            | 'NGN'
            | 'NIO'
            | 'NOK'
            | 'NPR'
            | 'NZD'
            | 'OMR'
            | 'PAB'
            | 'PEN'
            | 'PGK'
            | 'PHP'
            | 'PKR'
            | 'PLN'
            | 'PYG'
            | 'QAR'
            | 'RON'
            | 'RSD'
            | 'RUB'
            | 'RWF'
            | 'SAR'
            | 'SBD'
            | 'SCR'
            | 'SDG'
            | 'SEK'
            | 'SGD'
            | 'SHP'
            | 'SLE'
            | 'SLL'
            | 'SOS'
            | 'SRD'
            | 'SSP'
            | 'STN'
            | 'SVC'
            | 'SYP'
            | 'SZL'
            | 'THB'
            | 'TJS'
            | 'TMT'
            | 'TND'
            | 'TOP'
            | 'TRY'
            | 'TTD'
            | 'TWD'
            | 'TZS'
            | 'UAH'
            | 'UGX'
            | 'USD'
            | 'UYU'
            | 'UZS'
            | 'VES'
            | 'VND'
            | 'VUV'
            | 'WST'
            | 'XAF'
            | 'XCD'
            | 'XCG'
            | 'XDR'
            | 'XOF'
            | 'XPF'
            | 'XSU'
            | 'YER'
            | 'ZAR'
            | 'ZMW'
            | 'ZWG'
            | 'ZWL';
          /**
           * The server-formatted display string for the amount in its currency.
           */
          display: string;
        }
      }

      export interface SignOnBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface RelocationBonus {
        /**
         * minor units — cents, e.g. 2345 for $23.45
         * @minimum 0
         * @maximum 9007199254740991
         */
        amount: number;
        currency:
          | 'AED'
          | 'AFN'
          | 'ALL'
          | 'AMD'
          | 'ANG'
          | 'AOA'
          | 'ARS'
          | 'AUD'
          | 'AWG'
          | 'AZN'
          | 'BAM'
          | 'BBD'
          | 'BDT'
          | 'BGN'
          | 'BHD'
          | 'BIF'
          | 'BMD'
          | 'BND'
          | 'BOB'
          | 'BRL'
          | 'BSD'
          | 'BTN'
          | 'BWP'
          | 'BYN'
          | 'BZD'
          | 'CAD'
          | 'CDF'
          | 'CHF'
          | 'CLP'
          | 'CNY'
          | 'COP'
          | 'CRC'
          | 'CUC'
          | 'CUP'
          | 'CVE'
          | 'CZK'
          | 'DJF'
          | 'DKK'
          | 'DOP'
          | 'DZD'
          | 'EGP'
          | 'ERN'
          | 'ETB'
          | 'EUR'
          | 'FJD'
          | 'FKP'
          | 'GBP'
          | 'GEL'
          | 'GHS'
          | 'GIP'
          | 'GMD'
          | 'GNF'
          | 'GTQ'
          | 'GYD'
          | 'HKD'
          | 'HNL'
          | 'HRK'
          | 'HTG'
          | 'HUF'
          | 'IDR'
          | 'ILS'
          | 'INR'
          | 'IQD'
          | 'IRR'
          | 'ISK'
          | 'JMD'
          | 'JOD'
          | 'JPY'
          | 'KES'
          | 'KGS'
          | 'KHR'
          | 'KMF'
          | 'KPW'
          | 'KRW'
          | 'KWD'
          | 'KYD'
          | 'KZT'
          | 'LAK'
          | 'LBP'
          | 'LKR'
          | 'LRD'
          | 'LSL'
          | 'LYD'
          | 'MAD'
          | 'MDL'
          | 'MGA'
          | 'MKD'
          | 'MMK'
          | 'MNT'
          | 'MOP'
          | 'MRU'
          | 'MUR'
          | 'MVR'
          | 'MWK'
          | 'MXN'
          | 'MYR'
          | 'MZN'
          | 'NAD'
          | 'NGN'
          | 'NIO'
          | 'NOK'
          | 'NPR'
          | 'NZD'
          | 'OMR'
          | 'PAB'
          | 'PEN'
          | 'PGK'
          | 'PHP'
          | 'PKR'
          | 'PLN'
          | 'PYG'
          | 'QAR'
          | 'RON'
          | 'RSD'
          | 'RUB'
          | 'RWF'
          | 'SAR'
          | 'SBD'
          | 'SCR'
          | 'SDG'
          | 'SEK'
          | 'SGD'
          | 'SHP'
          | 'SLE'
          | 'SLL'
          | 'SOS'
          | 'SRD'
          | 'SSP'
          | 'STN'
          | 'SVC'
          | 'SYP'
          | 'SZL'
          | 'THB'
          | 'TJS'
          | 'TMT'
          | 'TND'
          | 'TOP'
          | 'TRY'
          | 'TTD'
          | 'TWD'
          | 'TZS'
          | 'UAH'
          | 'UGX'
          | 'USD'
          | 'UYU'
          | 'UZS'
          | 'VES'
          | 'VND'
          | 'VUV'
          | 'WST'
          | 'XAF'
          | 'XCD'
          | 'XCG'
          | 'XDR'
          | 'XOF'
          | 'XPF'
          | 'XSU'
          | 'YER'
          | 'ZAR'
          | 'ZMW'
          | 'ZWG'
          | 'ZWL';
        /**
         * The server-formatted display string for the amount in its currency.
         */
        display: string;
      }

      export interface Stock {
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        options: number;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        vestingScheduleMonths: number | null;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        cliffMonths: number | null;
      }
    }

    export interface Level {
      /**
       * The unique public id of the job level
       * @pattern ^jlvl_
       */
      id: string;
      code: string;
      name: string;
      track: 'ic' | 'manager' | 'executive';
    }
  }
}

export interface PayRateCreatedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'pay_rate.created';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: PayRateCreatedWebhookEvent.Data;
}

export namespace PayRateCreatedWebhookEvent {
  export interface Data {
    /**
     * The fixed pay-rate id, or null when the event represents a variable-pay boundary with no row.
     * @pattern ^pyr_
     */
    id: string | null;
    /**
     * The worker whose regular pay-rate timeline changed.
     * @pattern ^wrk_
     */
    workerId: string;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    effectiveDate: string;
  }
}

export interface PayRateDeletedWebhookEvent {
  /**
   * Unique event identifier (format: `<objectTag>:<uuid>`). Stable across retries.
   */
  id: string;
  /**
   * The event type.
   */
  type: 'pay_rate.deleted';
  /**
   * ISO 8601 timestamp of when the event occurred. Unchanged across retries.
   */
  timestamp: string;
  data: PayRateDeletedWebhookEvent.Data;
}

export namespace PayRateDeletedWebhookEvent {
  export interface Data {
    /**
     * The fixed pay-rate id, or null when the event represents a variable-pay boundary with no row.
     * @pattern ^pyr_
     */
    id: string | null;
    /**
     * The worker whose regular pay-rate timeline changed.
     * @pattern ^wrk_
     */
    workerId: string;
    /**
     * @pattern ^\d{4}-\d{2}-\d{2}$
     */
    effectiveDate: string;
  }
}

export type ParsedWebhookEvent =
  | TimeOffRequestCreatedWebhookEvent
  | TimeOffRequestReviewedWebhookEvent
  | TimeOffRequestDeletedWebhookEvent
  | TimeOffBalanceAdjustedWebhookEvent
  | WorkerCreatedWebhookEvent
  | WorkerUpdatedWebhookEvent
  | WorkerDeletedWebhookEvent
  | WorkerInviteSentWebhookEvent
  | WorkerInviteAcceptedWebhookEvent
  | WorkerOnboardingCompletedWebhookEvent
  | WorkerOffboardingStartedWebhookEvent
  | WorkerOffboardedWebhookEvent
  | WorkerReactivatedWebhookEvent
  | OfferCreatedWebhookEvent
  | OfferSignatureRequestedWebhookEvent
  | OfferSentWebhookEvent
  | OfferViewedWebhookEvent
  | OfferAcceptedWebhookEvent
  | OfferVoidedWebhookEvent
  | OfferExpiredWebhookEvent
  | PayRateCreatedWebhookEvent
  | PayRateDeletedWebhookEvent;

export declare namespace Webhooks {
  export {
    type TimeOffRequestCreatedWebhookEvent as TimeOffRequestCreatedWebhookEvent,
    type TimeOffRequestReviewedWebhookEvent as TimeOffRequestReviewedWebhookEvent,
    type TimeOffRequestDeletedWebhookEvent as TimeOffRequestDeletedWebhookEvent,
    type TimeOffBalanceAdjustedWebhookEvent as TimeOffBalanceAdjustedWebhookEvent,
    type WorkerCreatedWebhookEvent as WorkerCreatedWebhookEvent,
    type WorkerUpdatedWebhookEvent as WorkerUpdatedWebhookEvent,
    type WorkerDeletedWebhookEvent as WorkerDeletedWebhookEvent,
    type WorkerInviteSentWebhookEvent as WorkerInviteSentWebhookEvent,
    type WorkerInviteAcceptedWebhookEvent as WorkerInviteAcceptedWebhookEvent,
    type WorkerOnboardingCompletedWebhookEvent as WorkerOnboardingCompletedWebhookEvent,
    type WorkerOffboardingStartedWebhookEvent as WorkerOffboardingStartedWebhookEvent,
    type WorkerOffboardedWebhookEvent as WorkerOffboardedWebhookEvent,
    type WorkerReactivatedWebhookEvent as WorkerReactivatedWebhookEvent,
    type OfferCreatedWebhookEvent as OfferCreatedWebhookEvent,
    type OfferSignatureRequestedWebhookEvent as OfferSignatureRequestedWebhookEvent,
    type OfferSentWebhookEvent as OfferSentWebhookEvent,
    type OfferViewedWebhookEvent as OfferViewedWebhookEvent,
    type OfferAcceptedWebhookEvent as OfferAcceptedWebhookEvent,
    type OfferVoidedWebhookEvent as OfferVoidedWebhookEvent,
    type OfferExpiredWebhookEvent as OfferExpiredWebhookEvent,
    type PayRateCreatedWebhookEvent as PayRateCreatedWebhookEvent,
    type PayRateDeletedWebhookEvent as PayRateDeletedWebhookEvent,
    type ParsedWebhookEvent as ParsedWebhookEvent,
  };
}
