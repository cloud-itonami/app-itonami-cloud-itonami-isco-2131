export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2131" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-213-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.biologyresearchsupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2131" as const;
export const ONTOLOGY_DISPLAY_NAME = "Biology Research Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for biodiversity research, ecological surveys, and species monitoring operations governed by an independent BiologyGovernor verification layer." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/biology-research-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SpecimenRecord": "entityId",
  "EcologicalReport": "entityId",
  "SpeciesAnomaly": "entityId",
  "FieldEquipmentRequest": "entityId",
  "AuditLedgerEntry": "entityId",
  "HabitatZone": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "analyze-specimen-data": {
    "objectType": "SpecimenRecord",
    "primaryKey": "entityId"
  },
  "draft-ecological-report": {
    "objectType": "EcologicalReport",
    "primaryKey": "entityId"
  },
  "flag-species-anomaly": {
    "objectType": "SpeciesAnomaly",
    "primaryKey": "entityId"
  },
  "request-field-equipment": {
    "objectType": "FieldEquipmentRequest",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "approve-equipment-request": {
    "objectType": "FieldEquipmentRequest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
