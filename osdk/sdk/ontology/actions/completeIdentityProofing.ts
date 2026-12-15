import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeIdentityProofing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proofingId: {
      displayName: 'ProofingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proofingLevel: {
      displayName: 'ProofingLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    proofingMethod: {
      displayName: 'ProofingMethod';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Marks an identity proofing record as verified and stamps verifiedAt.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proofingId: ActionParam.PrimitiveType<'string'>;

    readonly proofingLevel: ActionParam.PrimitiveType<'integer'>;

    readonly proofingMethod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an identity proofing record as verified and stamps verifiedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeIdentityProofing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeIdentityProofing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an identity proofing record as verified and stamps verifiedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} proofingId
 * @param {ActionParam.PrimitiveType<"integer">} proofingLevel
 * @param {ActionParam.PrimitiveType<"string">} proofingMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface completeIdentityProofing extends ActionDefinition<completeIdentityProofing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeIdentityProofing';
    description: 'Marks an identity proofing record as verified and stamps verifiedAt.';
    displayName: 'Complete Identity Proofing';
    modifiedEntities: {
      IdentityProofingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeIdentityProofing.ParamsDefinition;
    rid: 'ri.action.complete-identity-proofing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-identity-proofing';

    signatures: completeIdentityProofing.Signatures;
  };
  apiName: 'completeIdentityProofing';
  type: 'action';
  unsanitizedApiName: 'complete-identity-proofing';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeIdentityProofing: completeIdentityProofing = {
  apiName: 'completeIdentityProofing',
  type: 'action',
  unsanitizedApiName: 'complete-identity-proofing',
  osdkMetadata: $osdkMetadata,
};
