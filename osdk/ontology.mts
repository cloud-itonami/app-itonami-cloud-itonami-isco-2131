import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objSpecimenRecord = defineObject({
  apiName: "SpecimenRecord",
  displayName: "Specimen Record",
  pluralDisplayName: "Specimen Records",
  description: "A recorded biological specimen collected during field or laboratory operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    speciesName: str(),
    collectionDate: ts(),
    latitude: dbl(),
    longitude: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEcologicalReport = defineObject({
  apiName: "EcologicalReport",
  displayName: "Ecological Report",
  pluralDisplayName: "Ecological Reports",
  description: "A drafted ecological report prepared for review by the BiologyGovernor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    draftedAt: ts(),
    reviewStatus: str(),
    specimenCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpeciesAnomaly = defineObject({
  apiName: "SpeciesAnomaly",
  displayName: "Species Anomaly",
  pluralDisplayName: "Species Anomalys",
  description: "An anomalous biological finding such as invasive species, disease outbreak, or population change.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    anomalyType: str(),
    severity: int(),
    detectedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldEquipmentRequest = defineObject({
  apiName: "FieldEquipmentRequest",
  displayName: "Field Equipment Request",
  pluralDisplayName: "Field Equipment Requests",
  description: "A proposed allocation of field equipment for upcoming research operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentType: str(),
    quantity: int(),
    requestedAt: ts(),
    isApproved: bool(),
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
  description: "An append-only audit record capturing governance decisions and state transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHabitatZone = defineObject({
  apiName: "HabitatZone",
  displayName: "Habitat Zone",
  pluralDisplayName: "Habitat Zones",
  description: "A defined geographic or ecological zone monitored for biodiversity research.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneName: str(),
    areaHectares: dbl(),
    conservationStatus: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSpecimenBelongsToZone = defineLink({
  apiName: "specimenBelongsToZone",
  one: {
    object: objSpecimenRecord,
    metadata: {
      apiName: "specimens",
      displayName: "specimens",
      pluralDisplayName: "specimens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHabitatZone,
    metadata: {
      apiName: "habitatZone",
      displayName: "habitatZone",
      pluralDisplayName: "habitatZone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportReferencesSpecimen = defineLink({
  apiName: "reportReferencesSpecimen",
  one: {
    object: objEcologicalReport,
    metadata: {
      apiName: "referencedSpecimens",
      displayName: "referencedSpecimens",
      pluralDisplayName: "referencedSpecimens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpecimenRecord,
    metadata: {
      apiName: "report",
      displayName: "report",
      pluralDisplayName: "report",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnomalyDetectedInZone = defineLink({
  apiName: "anomalyDetectedInZone",
  one: {
    object: objSpeciesAnomaly,
    metadata: {
      apiName: "anomalies",
      displayName: "anomalies",
      pluralDisplayName: "anomalies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHabitatZone,
    metadata: {
      apiName: "habitatZoneRef3",
      displayName: "habitatZoneRef3",
      pluralDisplayName: "habitatZoneRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryForReport = defineLink({
  apiName: "ledgerEntryForReport",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEcologicalReport,
    metadata: {
      apiName: "report",
      displayName: "report",
      pluralDisplayName: "report",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentRequestForZone = defineLink({
  apiName: "equipmentRequestForZone",
  one: {
    object: objFieldEquipmentRequest,
    metadata: {
      apiName: "equipmentRequests",
      displayName: "equipmentRequests",
      pluralDisplayName: "equipmentRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHabitatZone,
    metadata: {
      apiName: "habitatZoneRef5",
      displayName: "habitatZoneRef5",
      pluralDisplayName: "habitatZoneRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAnalyzeSpecimenData = defineCreateObjectAction({
  objectType: objSpecimenRecord,
  apiName: "analyze-specimen-data",
  displayName: "Analyze Specimen Data",
  description: "Propose a pipeline analysis over recorded specimens within a habitat zone.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    speciesName: reqStr(),
    collectionDate: reqTs(),
    latitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftEcologicalReport = defineCreateObjectAction({
  objectType: objEcologicalReport,
  apiName: "draft-ecological-report",
  displayName: "Draft Ecological Report",
  description: "Prepare a new ecological report for governor review based on specimen data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    draftedAt: reqTs(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSpeciesAnomaly = defineCreateObjectAction({
  objectType: objSpeciesAnomaly,
  apiName: "flag-species-anomaly",
  displayName: "Flag Species Anomaly",
  description: "Surface an anomalous finding such as invasive species, disease outbreak, or population change.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    anomalyType: reqStr(),
    severity: reqInt(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestFieldEquipment = defineCreateObjectAction({
  objectType: objFieldEquipmentRequest,
  apiName: "request-field-equipment",
  displayName: "Request Field Equipment",
  description: "Propose field equipment allocation for upcoming research operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentType: reqStr(),
    quantity: reqInt(),
    requestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Append an immutable entry to the audit ledger capturing a governance decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveEquipmentRequest = defineCreateObjectAction({
  objectType: objFieldEquipmentRequest,
  apiName: "approve-equipment-request",
  displayName: "Approve Equipment Request",
  description: "Approve or reject a field equipment allocation request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentType: reqStr(),
    quantity: reqInt(),
    requestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
