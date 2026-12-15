export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-2910-gbr-smmt" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-29-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.smmtvehiclemanufacturingrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc2910GbrSm" as const;
export const ONTOLOGY_DISPLAY_NAME = "SMMT Motor Vehicle Manufacturing Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Society of Motor Manufacturers and Traders (SMMT) industry rule and history catalog aligned to ISIC 2910 (manufacture of motor vehicles), governing UK motor vehicle manufacturing comp" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/smmt-vehicle-manufacturing-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "entityId",
  "ComplianceFact": "entityId",
  "ManufacturingEntity": "entityId",
  "RuleHistoryEntry": "entityId",
  "AuditLedgerRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "entityId"
  },
  "verify-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "amend-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-record": {
    "objectType": "AuditLedgerRecord",
    "primaryKey": "entityId"
  },
  "enroll-manufacturing-entity": {
    "objectType": "ManufacturingEntity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
