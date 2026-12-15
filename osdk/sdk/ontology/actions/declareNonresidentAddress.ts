import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace declareNonresidentAddress {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    addressRecordId: {
      displayName: 'AddressRecordId';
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
    declaredAt: {
      displayName: 'DeclaredAt';
      multiplicity: false;
      nullable: true;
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
    isNonresident: {
      displayName: 'IsNonresident';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    prefectureCode: {
      displayName: 'PrefectureCode';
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
   * Records a nonresident address declaration with the associated prefecture code.
   */
  export interface Params {
    readonly addressRecordId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isNonresident: ActionParam.PrimitiveType<'boolean'>;

    readonly prefectureCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a nonresident address declaration with the associated prefecture code.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: declareNonresidentAddress.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<declareNonresidentAddress.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a nonresident address declaration with the associated prefecture code.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} addressRecordId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [declaredAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isNonresident
 * @param {ActionParam.PrimitiveType<"string">} prefectureCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface declareNonresidentAddress extends ActionDefinition<declareNonresidentAddress.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'declareNonresidentAddress';
    description: 'Records a nonresident address declaration with the associated prefecture code.';
    displayName: 'Declare Nonresident Address';
    modifiedEntities: {
      NonresidentAddressRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: declareNonresidentAddress.ParamsDefinition;
    rid: 'ri.action.declare-nonresident-address';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'declare-nonresident-address';

    signatures: declareNonresidentAddress.Signatures;
  };
  apiName: 'declareNonresidentAddress';
  type: 'action';
  unsanitizedApiName: 'declare-nonresident-address';
  osdkMetadata: typeof $osdkMetadata;
}

export const declareNonresidentAddress: declareNonresidentAddress = {
  apiName: 'declareNonresidentAddress',
  type: 'action',
  unsanitizedApiName: 'declare-nonresident-address',
  osdkMetadata: $osdkMetadata,
};
