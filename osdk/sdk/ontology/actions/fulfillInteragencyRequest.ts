import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillInteragencyRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    holdingAgencyCode: {
      displayName: 'HoldingAgencyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    informationCategory: {
      displayName: 'InformationCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestingAgencyCode: {
      displayName: 'RequestingAgencyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestStatus: {
      displayName: 'RequestStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Transitions an interagency request from UNDER_REVIEW to FULFILLED, contingent on consent and proofing gates.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdingAgencyCode: ActionParam.PrimitiveType<'string'>;

    readonly informationCategory: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestingAgencyCode: ActionParam.PrimitiveType<'string'>;

    readonly requestStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions an interagency request from UNDER_REVIEW to FULFILLED, contingent on consent and proofing gates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillInteragencyRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillInteragencyRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions an interagency request from UNDER_REVIEW to FULFILLED, contingent on consent and proofing gates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} holdingAgencyCode
 * @param {ActionParam.PrimitiveType<"string">} informationCategory
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} requestingAgencyCode
 * @param {ActionParam.PrimitiveType<"string">} [requestStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillInteragencyRequest extends ActionDefinition<fulfillInteragencyRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillInteragencyRequest';
    description: 'Transitions an interagency request from UNDER_REVIEW to FULFILLED, contingent on consent and proofing gates.';
    displayName: 'Fulfill Interagency Request';
    modifiedEntities: {
      InteragencyRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillInteragencyRequest.ParamsDefinition;
    rid: 'ri.action.fulfill-interagency-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-interagency-request';

    signatures: fulfillInteragencyRequest.Signatures;
  };
  apiName: 'fulfillInteragencyRequest';
  type: 'action';
  unsanitizedApiName: 'fulfill-interagency-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillInteragencyRequest: fulfillInteragencyRequest = {
  apiName: 'fulfillInteragencyRequest',
  type: 'action',
  unsanitizedApiName: 'fulfill-interagency-request',
  osdkMetadata: $osdkMetadata,
};
