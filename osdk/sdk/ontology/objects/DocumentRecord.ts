import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FilingAction } from './FilingAction.js';
import type { ArchiveShelf } from './ArchiveShelf.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DocumentRecord {
  export type PropertyKeys =
    | 'confidentialityLevel'
    | 'createdAt'
    | 'documentCategory'
    | 'documentTitle'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isArchived'
    | 'lastCopiedAt'
    | 'retentionDays'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly filingActions: $SingleLinkAccessor<FilingAction>;
    readonly storedDocuments: ArchiveShelf.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfidentialityLevel'
     */
    readonly confidentialityLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DocumentCategory'
     */
    readonly documentCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DocumentTitle'
     */
    readonly documentTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsArchived'
     */
    readonly isArchived: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCopiedAt'
     */
    readonly lastCopiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetentionDays'
     */
    readonly retentionDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DocumentRecord, DocumentRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DocumentRecord.Props = keyof DocumentRecord.Props,
  > = $Osdk.Instance<DocumentRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DocumentRecord.Props = keyof DocumentRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DocumentRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DocumentRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DocumentRecord.ObjectSet;
    props: DocumentRecord.Props;
    linksType: DocumentRecord.Links;
    strictProps: DocumentRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DocumentRecord';
    description: 'A physical document tracked through the filing-and-copying pipeline, carrying retention and handling metadata.';
    displayName: 'Document Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      filingActions: $ObjectMetadata.Link<FilingAction, false>;
      storedDocuments: $ObjectMetadata.Link<ArchiveShelf, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfidentialityLevel'
       */
      confidentialityLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DocumentCategory'
       */
      documentCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DocumentTitle'
       */
      documentTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsArchived'
       */
      isArchived: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCopiedAt'
       */
      lastCopiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetentionDays'
       */
      retentionDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DocumentRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DocumentRecord = {
  type: 'object',
  apiName: 'DocumentRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DocumentRecord',
  },
} satisfies DocumentRecord & { internalDoNotUseMetadata: { rid: string } } as DocumentRecord;
