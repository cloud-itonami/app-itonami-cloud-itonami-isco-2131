import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace analyzeSpecimenData {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectionDate: {
      displayName: 'CollectionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    latitude: {
      displayName: 'Latitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    longitude: {
      displayName: 'Longitude';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    speciesName: {
      displayName: 'SpeciesName';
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
   * Propose a pipeline analysis over recorded specimens within a habitat zone.
   */
  export interface Params {
    readonly collectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly latitude: ActionParam.PrimitiveType<'double'>;

    readonly longitude?: ActionParam.PrimitiveType<'double'> | null;

    readonly speciesName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a pipeline analysis over recorded specimens within a habitat zone.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: analyzeSpecimenData.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<analyzeSpecimenData.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a pipeline analysis over recorded specimens within a habitat zone.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} collectionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"double">} latitude
 * @param {ActionParam.PrimitiveType<"double">} [longitude]
 * @param {ActionParam.PrimitiveType<"string">} speciesName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface analyzeSpecimenData extends ActionDefinition<analyzeSpecimenData.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'analyzeSpecimenData';
    description: 'Propose a pipeline analysis over recorded specimens within a habitat zone.';
    displayName: 'Analyze Specimen Data';
    modifiedEntities: {
      SpecimenRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: analyzeSpecimenData.ParamsDefinition;
    rid: 'ri.action.analyze-specimen-data';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'analyze-specimen-data';

    signatures: analyzeSpecimenData.Signatures;
  };
  apiName: 'analyzeSpecimenData';
  type: 'action';
  unsanitizedApiName: 'analyze-specimen-data';
  osdkMetadata: typeof $osdkMetadata;
}

export const analyzeSpecimenData: analyzeSpecimenData = {
  apiName: 'analyzeSpecimenData',
  type: 'action',
  unsanitizedApiName: 'analyze-specimen-data',
  osdkMetadata: $osdkMetadata,
};
