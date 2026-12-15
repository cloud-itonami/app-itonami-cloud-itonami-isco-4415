export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4415" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-441-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.filingcopyingpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4415" as const;
export const ONTOLOGY_DISPLAY_NAME = "Filing & Copying Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent filing-and-copying robot practice where a governor gates physical document handling actions under ISCO-08 4415." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/filing-copying-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DocumentRecord": "entityId",
  "FilingAction": "entityId",
  "ArchiveShelf": "entityId",
  "GovernorPolicy": "entityId",
  "RobotWorkOrder": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-filing-action": {
    "objectType": "FilingAction",
    "primaryKey": "entityId"
  },
  "approve-governed-action": {
    "objectType": "FilingAction",
    "primaryKey": "entityId"
  },
  "archive-document-to-shelf": {
    "objectType": "DocumentRecord",
    "primaryKey": "entityId"
  },
  "dispatch-robot-work-order": {
    "objectType": "RobotWorkOrder",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
