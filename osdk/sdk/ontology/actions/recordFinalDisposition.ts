import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordFinalDisposition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ceremonyType: {
      displayName: 'CeremonyType';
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
    dispositionMethod: {
      displayName: 'DispositionMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispositionTimestamp: {
      displayName: 'DispositionTimestamp';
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
    facilityName: {
      displayName: 'FacilityName';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Log the completed disposition event with method, timing, and facility details.
   */
  export interface Params {
    readonly ceremonyType?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispositionMethod: ActionParam.PrimitiveType<'string'>;

    readonly dispositionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the completed disposition event with method, timing, and facility details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordFinalDisposition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordFinalDisposition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the completed disposition event with method, timing, and facility details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [ceremonyType]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dispositionMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} dispositionTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordFinalDisposition extends ActionDefinition<recordFinalDisposition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFinalDisposition';
    description: 'Log the completed disposition event with method, timing, and facility details.';
    displayName: 'Record Final Disposition';
    modifiedEntities: {
      FinalDisposition: {
        created: true;
        modified: false;
      };
    };
    parameters: recordFinalDisposition.ParamsDefinition;
    rid: 'ri.action.record-final-disposition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-final-disposition';

    signatures: recordFinalDisposition.Signatures;
  };
  apiName: 'recordFinalDisposition';
  type: 'action';
  unsanitizedApiName: 'record-final-disposition';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordFinalDisposition: recordFinalDisposition = {
  apiName: 'recordFinalDisposition',
  type: 'action',
  unsanitizedApiName: 'record-final-disposition',
  osdkMetadata: $osdkMetadata,
};
