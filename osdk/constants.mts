export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9603" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-960-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.funeralservicesisic9603" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9603" as const;
export const ONTOLOGY_DISPLAY_NAME = "Funeral Services Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for funeral and death-care operations covering case intake, jurisdiction assessment, disposition authorization, and final disposition per ISIC Rev.5 9603." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/funeral-services-isic-9603-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FuneralCase": "entityId",
  "JurisdictionAssessment": "entityId",
  "DispositionAuthorization": "entityId",
  "FinalDisposition": "entityId",
  "FuneralOperator": "entityId",
  "RegulatoryPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-funeral-case": {
    "objectType": "FuneralCase",
    "primaryKey": "entityId"
  },
  "assess-jurisdiction": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "grant-disposition-authorization": {
    "objectType": "DispositionAuthorization",
    "primaryKey": "entityId"
  },
  "record-final-disposition": {
    "objectType": "FinalDisposition",
    "primaryKey": "entityId"
  },
  "activate-funeral-operator": {
    "objectType": "FuneralOperator",
    "primaryKey": "entityId"
  },
  "advance-regulatory-phase": {
    "objectType": "RegulatoryPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
