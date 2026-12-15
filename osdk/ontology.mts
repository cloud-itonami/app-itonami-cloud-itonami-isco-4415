import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4415 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDocumentRecord = defineObject({
  apiName: "DocumentRecord",
  displayName: "Document Record",
  pluralDisplayName: "Document Records",
  description: "A physical document tracked through the filing-and-copying pipeline, carrying retention and handling metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentTitle: str(),
    documentCategory: str(),
    retentionDays: int(),
    confidentialityLevel: str(),
    lastCopiedAt: ts(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingAction = defineObject({
  apiName: "FilingAction",
  displayName: "Filing Action",
  pluralDisplayName: "Filing Actions",
  description: "A proposed or executed action on a document, gated by the Filing Copying Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    riskLevel: str(),
    proposedBy: str(),
    governorDecision: str(),
    executedAt: ts(),
    requiresHumanSignoff: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArchiveShelf = defineObject({
  apiName: "ArchiveShelf",
  displayName: "Archive Shelf",
  pluralDisplayName: "Archive Shelfs",
  description: "A physical archive location where sorted and copied documents are stored.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shelfLabel: str(),
    capacityDocuments: int(),
    currentOccupancy: int(),
    climateControlled: bool(),
    lastInspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the Filing Copying Governor to gate actions by risk level or document category.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    appliesToRiskLevel: str(),
    appliesToCategory: str(),
    requiresSignoff: bool(),
    isActive: bool(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotWorkOrder = defineObject({
  apiName: "RobotWorkOrder",
  displayName: "Robot Work Order",
  pluralDisplayName: "Robot Work Orders",
  description: "A work order dispatched to the filing-and-copying robot to perform physical document handling tasks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotId: str(),
    taskDescription: str(),
    priority: int(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing every governance decision and physical action taken.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    relatedEntityId: str(),
    ledgerHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDocumentHasFilingAction = defineLink({
  apiName: "documentHasFilingAction",
  one: {
    object: objDocumentRecord,
    metadata: {
      apiName: "filingActions",
      displayName: "filingActions",
      pluralDisplayName: "filingActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingAction,
    metadata: {
      apiName: "documentRecord",
      displayName: "documentRecord",
      pluralDisplayName: "documentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingActionTargetsDocument = defineLink({
  apiName: "filingActionTargetsDocument",
  one: {
    object: objFilingAction,
    metadata: {
      apiName: "targetDocument",
      displayName: "targetDocument",
      pluralDisplayName: "targetDocument",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentRecord,
    metadata: {
      apiName: "filingActions",
      displayName: "filingActions",
      pluralDisplayName: "filingActions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentStoredOnShelf = defineLink({
  apiName: "documentStoredOnShelf",
  one: {
    object: objDocumentRecord,
    metadata: {
      apiName: "storedDocuments",
      displayName: "storedDocuments",
      pluralDisplayName: "storedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArchiveShelf,
    metadata: {
      apiName: "archiveShelf",
      displayName: "archiveShelf",
      pluralDisplayName: "archiveShelf",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGatesAction = defineLink({
  apiName: "governorPolicyGatesAction",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "gatedActions",
      displayName: "gatedActions",
      pluralDisplayName: "gatedActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingAction,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotWorkOrderProducesAction = defineLink({
  apiName: "robotWorkOrderProducesAction",
  one: {
    object: objRobotWorkOrder,
    metadata: {
      apiName: "producedActions",
      displayName: "producedActions",
      pluralDisplayName: "producedActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingAction,
    metadata: {
      apiName: "sourceWorkOrder",
      displayName: "sourceWorkOrder",
      pluralDisplayName: "sourceWorkOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeFilingAction = defineCreateObjectAction({
  objectType: objFilingAction,
  apiName: "propose-filing-action",
  displayName: "Propose Filing Action",
  description: "Creates a new filing action proposal on a document record, routed to the governor for risk assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    riskLevel: reqStr(),
    proposedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernedAction = defineCreateObjectAction({
  objectType: objFilingAction,
  apiName: "approve-governed-action",
  displayName: "Approve Governed Action",
  description: "Records a governor approval decision on a pending filing action, enabling robot execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    riskLevel: reqStr(),
    proposedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveDocumentToShelf = defineCreateObjectAction({
  objectType: objDocumentRecord,
  apiName: "archive-document-to-shelf",
  displayName: "Archive Document to Shelf",
  description: "Marks a document as archived and assigns it to a specific archive shelf location.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentTitle: reqStr(),
    documentCategory: reqStr(),
    retentionDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotWorkOrder = defineCreateObjectAction({
  objectType: objRobotWorkOrder,
  apiName: "dispatch-robot-work-order",
  displayName: "Dispatch Robot Work Order",
  description: "Creates and queues a new robot work order for physical document handling tasks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotId: reqStr(),
    taskDescription: reqStr(),
    priority: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Computes the cryptographic hash and marks an audit ledger entry as immutable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enables a governor policy rule so it begins gating matching filing actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    appliesToRiskLevel: reqStr(),
    appliesToCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
