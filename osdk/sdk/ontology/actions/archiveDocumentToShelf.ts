import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace archiveDocumentToShelf {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidentialityLevel: {
      displayName: 'ConfidentialityLevel';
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
    documentCategory: {
      displayName: 'DocumentCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentTitle: {
      displayName: 'DocumentTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isArchived: {
      displayName: 'IsArchived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCopiedAt: {
      displayName: 'LastCopiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    retentionDays: {
      displayName: 'RetentionDays';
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
   * Marks a document as archived and assigns it to a specific archive shelf location.
   */
  export interface Params {
    readonly confidentialityLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentCategory: ActionParam.PrimitiveType<'string'>;

    readonly documentTitle: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isArchived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCopiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly retentionDays: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a document as archived and assigns it to a specific archive shelf location.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveDocumentToShelf.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveDocumentToShelf.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a document as archived and assigns it to a specific archive shelf location.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [confidentialityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentCategory
 * @param {ActionParam.PrimitiveType<"string">} documentTitle
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isArchived]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCopiedAt]
 * @param {ActionParam.PrimitiveType<"integer">} retentionDays
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface archiveDocumentToShelf extends ActionDefinition<archiveDocumentToShelf.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveDocumentToShelf';
    description: 'Marks a document as archived and assigns it to a specific archive shelf location.';
    displayName: 'Archive Document to Shelf';
    modifiedEntities: {
      DocumentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: archiveDocumentToShelf.ParamsDefinition;
    rid: 'ri.action.archive-document-to-shelf';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-document-to-shelf';

    signatures: archiveDocumentToShelf.Signatures;
  };
  apiName: 'archiveDocumentToShelf';
  type: 'action';
  unsanitizedApiName: 'archive-document-to-shelf';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveDocumentToShelf: archiveDocumentToShelf = {
  apiName: 'archiveDocumentToShelf',
  type: 'action',
  unsanitizedApiName: 'archive-document-to-shelf',
  osdkMetadata: $osdkMetadata,
};
