export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-jpn-mynumber" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-jpn-mynumber-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mynumberplatformboundary" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenJpnMynumber" as const;
export const ONTOLOGY_DISPLAY_NAME = "My Number Platform Boundary Ontology" as const;
export const ONTOLOGY_SUMMARY = "A reference-architecture ontology modelling Japan's My Number platform boundary — consent gates, identity proofing, interagency information requests, disclosure reviews, and audit trails — derived exc" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "mynumberPlatformBoundaryToRepositoryAnchor",
    "fromObject": "ConsentGate",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "mynumberPlatformBoundaryToCanonicalParent",
    "fromObject": "ConsentGate",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 13 as const;
export const SDK_PACKAGE_NAME = "@itonami/mynumber-platform-boundary-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConsentGate": "entityId",
  "IdentityProofingRecord": "entityId",
  "InteragencyRequest": "entityId",
  "DisclosureReview": "entityId",
  "AuditTrailEntry": "entityId",
  "NonresidentAddressRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "grant-consent-gate": {
    "objectType": "ConsentGate",
    "primaryKey": "entityId"
  },
  "revoke-consent-gate": {
    "objectType": "ConsentGate",
    "primaryKey": "entityId"
  },
  "complete-identity-proofing": {
    "objectType": "IdentityProofingRecord",
    "primaryKey": "entityId"
  },
  "submit-disclosure-review": {
    "objectType": "DisclosureReview",
    "primaryKey": "entityId"
  },
  "fulfill-interagency-request": {
    "objectType": "InteragencyRequest",
    "primaryKey": "entityId"
  },
  "declare-nonresident-address": {
    "objectType": "NonresidentAddressRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
