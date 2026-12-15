import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollManufacturingEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    countryCode: {
      displayName: 'CountryCode';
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
    foundedYear: {
      displayName: 'FoundedYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSmmtMember: {
      displayName: 'IsSmmtMember';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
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
   * Enroll a new motor vehicle manufacturing entity into the SMMT assessment scope with ISO 3166 country code validation.
   */
  export interface Params {
    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foundedYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSmmtMember?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enroll a new motor vehicle manufacturing entity into the SMMT assessment scope with ISO 3166 country code validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollManufacturingEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollManufacturingEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enroll a new motor vehicle manufacturing entity into the SMMT assessment scope with ISO 3166 country code validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [foundedYear]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSmmtMember]
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollManufacturingEntity extends ActionDefinition<enrollManufacturingEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollManufacturingEntity';
    description: 'Enroll a new motor vehicle manufacturing entity into the SMMT assessment scope with ISO 3166 country code validation.';
    displayName: 'Enroll Manufacturing Entity';
    modifiedEntities: {
      ManufacturingEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollManufacturingEntity.ParamsDefinition;
    rid: 'ri.action.enroll-manufacturing-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-manufacturing-entity';

    signatures: enrollManufacturingEntity.Signatures;
  };
  apiName: 'enrollManufacturingEntity';
  type: 'action';
  unsanitizedApiName: 'enroll-manufacturing-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollManufacturingEntity: enrollManufacturingEntity = {
  apiName: 'enrollManufacturingEntity',
  type: 'action',
  unsanitizedApiName: 'enroll-manufacturing-entity',
  osdkMetadata: $osdkMetadata,
};
