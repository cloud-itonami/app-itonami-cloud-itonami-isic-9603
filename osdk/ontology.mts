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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9603 under ADR-2608130100 and ADR-0093.",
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

export const objFuneralCase = defineObject({
  apiName: "FuneralCase",
  displayName: "Funeral Case",
  pluralDisplayName: "Funeral Cases",
  description: "A death-care case record tracking the full lifecycle from intake through final disposition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseNumber: str(),
    decedentName: str(),
    dateOfDeath: ts(),
    intakeTimestamp: ts(),
    status: str(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "Assessment of applicable legal jurisdiction and regulatory requirements for a funeral case.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    regulatoryBody: str(),
    assessmentTimestamp: ts(),
    complianceScore: dbl(),
    requiresPermit: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispositionAuthorization = defineObject({
  apiName: "DispositionAuthorization",
  displayName: "Disposition Authorization",
  pluralDisplayName: "Disposition Authorizations",
  description: "Authorization record for cremation or burial disposition, including required approvals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorizationType: str(),
    authorizingOfficial: str(),
    authorizationTimestamp: ts(),
    permitNumber: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinalDisposition = defineObject({
  apiName: "FinalDisposition",
  displayName: "Final Disposition",
  pluralDisplayName: "Final Dispositions",
  description: "Record of the completed disposition event including timing, location, and ceremony details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispositionMethod: str(),
    dispositionTimestamp: ts(),
    facilityName: str(),
    ceremonyType: str(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFuneralOperator = defineObject({
  apiName: "FuneralOperator",
  displayName: "Funeral Operator",
  pluralDisplayName: "Funeral Operators",
  description: "Licensed funeral home operator entity responsible for case handling and disposition services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorLicense: str(),
    operatorName: str(),
    licenseExpiry: ts(),
    serviceCapacity: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryPhase = defineObject({
  apiName: "RegulatoryPhase",
  displayName: "Regulatory Phase",
  pluralDisplayName: "Regulatory Phases",
  description: "A defined phase in the funeral regulatory workflow with entry and exit criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    entryCriteria: str(),
    exitCriteria: str(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseHasAssessment = defineLink({
  apiName: "caseHasAssessment",
  one: {
    object: objFuneralCase,
    metadata: {
      apiName: "jurisdictionAssessments",
      displayName: "jurisdictionAssessments",
      pluralDisplayName: "jurisdictionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "funeralCase",
      displayName: "funeralCase",
      pluralDisplayName: "funeralCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentAuthorizesDisposition = defineLink({
  apiName: "assessmentAuthorizesDisposition",
  one: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "dispositionAuthorizations",
      displayName: "dispositionAuthorizations",
      pluralDisplayName: "dispositionAuthorizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispositionAuthorization,
    metadata: {
      apiName: "jurisdictionAssessment",
      displayName: "jurisdictionAssessment",
      pluralDisplayName: "jurisdictionAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthorizationCompletesDisposition = defineLink({
  apiName: "authorizationCompletesDisposition",
  one: {
    object: objDispositionAuthorization,
    metadata: {
      apiName: "finalDispositions",
      displayName: "finalDispositions",
      pluralDisplayName: "finalDispositions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinalDisposition,
    metadata: {
      apiName: "dispositionAuthorization",
      displayName: "dispositionAuthorization",
      pluralDisplayName: "dispositionAuthorization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorManagesCase = defineLink({
  apiName: "operatorManagesCase",
  one: {
    object: objFuneralOperator,
    metadata: {
      apiName: "managedCases",
      displayName: "managedCases",
      pluralDisplayName: "managedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFuneralCase,
    metadata: {
      apiName: "funeralOperator",
      displayName: "funeralOperator",
      pluralDisplayName: "funeralOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseFollowsPhase = defineLink({
  apiName: "caseFollowsPhase",
  one: {
    object: objFuneralCase,
    metadata: {
      apiName: "regulatoryPhases",
      displayName: "regulatoryPhases",
      pluralDisplayName: "regulatoryPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryPhase,
    metadata: {
      apiName: "funeralCase",
      displayName: "funeralCase",
      pluralDisplayName: "funeralCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenFuneralCase = defineCreateObjectAction({
  objectType: objFuneralCase,
  apiName: "open-funeral-case",
  displayName: "Open Funeral Case",
  description: "Create a new funeral case record from decedent information and assign an operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseNumber: reqStr(),
    decedentName: reqStr(),
    dateOfDeath: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessJurisdiction = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "assess-jurisdiction",
  displayName: "Assess Jurisdiction",
  description: "Evaluate and record the applicable jurisdiction and regulatory requirements for a case.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    regulatoryBody: reqStr(),
    assessmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantDispositionAuthorization = defineCreateObjectAction({
  objectType: objDispositionAuthorization,
  apiName: "grant-disposition-authorization",
  displayName: "Grant Disposition Authorization",
  description: "Issue a disposition authorization after jurisdiction assessment is complete.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorizationType: reqStr(),
    authorizingOfficial: reqStr(),
    authorizationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFinalDisposition = defineCreateObjectAction({
  objectType: objFinalDisposition,
  apiName: "record-final-disposition",
  displayName: "Record Final Disposition",
  description: "Log the completed disposition event with method, timing, and facility details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispositionMethod: reqStr(),
    dispositionTimestamp: reqTs(),
    facilityName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateFuneralOperator = defineCreateObjectAction({
  objectType: objFuneralOperator,
  apiName: "activate-funeral-operator",
  displayName: "Activate Funeral Operator",
  description: "Register or reactivate a funeral operator entity and assign a license.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorLicense: reqStr(),
    operatorName: reqStr(),
    licenseExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRegulatoryPhase = defineCreateObjectAction({
  objectType: objRegulatoryPhase,
  apiName: "advance-regulatory-phase",
  displayName: "Advance Regulatory Phase",
  description: "Transition a case to the next regulatory phase after exit criteria are met.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    entryCriteria: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
