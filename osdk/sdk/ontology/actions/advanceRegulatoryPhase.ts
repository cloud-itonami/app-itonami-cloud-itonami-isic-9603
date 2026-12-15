import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceRegulatoryPhase {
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
    entryCriteria: {
      displayName: 'EntryCriteria';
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
    exitCriteria: {
      displayName: 'ExitCriteria';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseOrder: {
      displayName: 'PhaseOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Transition a case to the next regulatory phase after exit criteria are met.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryCriteria: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitCriteria?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly phaseOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition a case to the next regulatory phase after exit criteria are met.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceRegulatoryPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceRegulatoryPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition a case to the next regulatory phase after exit criteria are met.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryCriteria
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [exitCriteria]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"integer">} phaseOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceRegulatoryPhase extends ActionDefinition<advanceRegulatoryPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceRegulatoryPhase';
    description: 'Transition a case to the next regulatory phase after exit criteria are met.';
    displayName: 'Advance Regulatory Phase';
    modifiedEntities: {
      RegulatoryPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceRegulatoryPhase.ParamsDefinition;
    rid: 'ri.action.advance-regulatory-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-regulatory-phase';

    signatures: advanceRegulatoryPhase.Signatures;
  };
  apiName: 'advanceRegulatoryPhase';
  type: 'action';
  unsanitizedApiName: 'advance-regulatory-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceRegulatoryPhase: advanceRegulatoryPhase = {
  apiName: 'advanceRegulatoryPhase',
  type: 'action',
  unsanitizedApiName: 'advance-regulatory-phase',
  osdkMetadata: $osdkMetadata,
};
