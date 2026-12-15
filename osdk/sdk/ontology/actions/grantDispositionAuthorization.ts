import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantDispositionAuthorization {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorizationTimestamp: {
      displayName: 'AuthorizationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    authorizationType: {
      displayName: 'AuthorizationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authorizingOfficial: {
      displayName: 'AuthorizingOfficial';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    permitNumber: {
      displayName: 'PermitNumber';
      multiplicity: false;
      nullable: true;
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
   * Issue a disposition authorization after jurisdiction assessment is complete.
   */
  export interface Params {
    readonly authorizationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly authorizationType: ActionParam.PrimitiveType<'string'>;

    readonly authorizingOfficial: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly permitNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a disposition authorization after jurisdiction assessment is complete.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantDispositionAuthorization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantDispositionAuthorization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a disposition authorization after jurisdiction assessment is complete.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} authorizationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} authorizationType
 * @param {ActionParam.PrimitiveType<"string">} authorizingOfficial
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [permitNumber]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantDispositionAuthorization extends ActionDefinition<grantDispositionAuthorization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantDispositionAuthorization';
    description: 'Issue a disposition authorization after jurisdiction assessment is complete.';
    displayName: 'Grant Disposition Authorization';
    modifiedEntities: {
      DispositionAuthorization: {
        created: true;
        modified: false;
      };
    };
    parameters: grantDispositionAuthorization.ParamsDefinition;
    rid: 'ri.action.grant-disposition-authorization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-disposition-authorization';

    signatures: grantDispositionAuthorization.Signatures;
  };
  apiName: 'grantDispositionAuthorization';
  type: 'action';
  unsanitizedApiName: 'grant-disposition-authorization';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantDispositionAuthorization: grantDispositionAuthorization = {
  apiName: 'grantDispositionAuthorization',
  type: 'action',
  unsanitizedApiName: 'grant-disposition-authorization',
  osdkMetadata: $osdkMetadata,
};
