import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantConsentGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentId: {
      displayName: 'ConsentId';
      multiplicity: false;
      nullable: false;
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isGranted: {
      displayName: 'IsGranted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    purposeCode: {
      displayName: 'PurposeCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requesterOrgId: {
      displayName: 'RequesterOrgId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Records an affirmative consent grant, setting isGranted to true and stamping grantedAt.
   */
  export interface Params {
    readonly consentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isGranted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly purposeCode: ActionParam.PrimitiveType<'string'>;

    readonly requesterOrgId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an affirmative consent grant, setting isGranted to true and stamping grantedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantConsentGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantConsentGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an affirmative consent grant, setting isGranted to true and stamping grantedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [grantedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isGranted]
 * @param {ActionParam.PrimitiveType<"string">} purposeCode
 * @param {ActionParam.PrimitiveType<"string">} requesterOrgId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantConsentGate extends ActionDefinition<grantConsentGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantConsentGate';
    description: 'Records an affirmative consent grant, setting isGranted to true and stamping grantedAt.';
    displayName: 'Grant Consent Gate';
    modifiedEntities: {
      ConsentGate: {
        created: true;
        modified: false;
      };
    };
    parameters: grantConsentGate.ParamsDefinition;
    rid: 'ri.action.grant-consent-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-consent-gate';

    signatures: grantConsentGate.Signatures;
  };
  apiName: 'grantConsentGate';
  type: 'action';
  unsanitizedApiName: 'grant-consent-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantConsentGate: grantConsentGate = {
  apiName: 'grantConsentGate',
  type: 'action',
  unsanitizedApiName: 'grant-consent-gate',
  osdkMetadata: $osdkMetadata,
};
