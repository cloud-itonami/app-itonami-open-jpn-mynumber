import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objConsentGate = defineObject({
  apiName: "ConsentGate",
  displayName: "Consent Gate",
  pluralDisplayName: "Consent Gates",
  description: "A governed consent boundary that mediates access to My Number platform data between requesting and holding agencies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateStatus: str(),
    consentScope: str(),
    validFrom: ts(),
    validUntil: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityProofingRecord = defineObject({
  apiName: "IdentityProofingRecord",
  displayName: "Identity Proofing Record",
  pluralDisplayName: "Identity Proofing Records",
  description: "A record tracking the identity verification lifecycle for a subject against the Local Authentication Platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proofingMethod: str(),
    assuranceLevel: int(),
    isVerified: bool(),
    proofingTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInteragencyRequest = defineObject({
  apiName: "InteragencyRequest",
  displayName: "Interagency Information Request",
  pluralDisplayName: "Interagency Information Requests",
  description: "A formal request between government agencies for information provision under the My Number platform boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestingAgencyCode: str(),
    holdingAgencyCode: str(),
    informationCategory: str(),
    requestStatus: str(),
    submittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosureReview = defineObject({
  apiName: "DisclosureReview",
  displayName: "Disclosure Review",
  pluralDisplayName: "Disclosure Reviews",
  description: "A review record evaluating whether a disclosure request satisfies risk and legal criteria under the DMN decision table.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewOutcome: str(),
    riskScore: dbl(),
    reviewerRole: str(),
    reviewedAt: ts(),
    isEscalated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditTrailEntry = defineObject({
  apiName: "AuditTrailEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "An immutable audit log entry recording state transitions and access events across the My Number platform boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNonresidentAddressRecord = defineObject({
  apiName: "NonresidentAddressRecord",
  displayName: "Nonresident Address Record",
  pluralDisplayName: "Nonresident Address Records",
  description: "A record tracking address declarations for nonresident individuals under the My Number platform boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    declaredAddress: str(),
    isCurrent: bool(),
    declaredAt: ts(),
    municipalityCode: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkConsentGateAuthorizesRequest = defineLink({
  apiName: "consentGateAuthorizesRequest",
  one: {
    object: objConsentGate,
    metadata: {
      apiName: "authorizedRequests",
      displayName: "authorizedRequests",
      pluralDisplayName: "authorizedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInteragencyRequest,
    metadata: {
      apiName: "authorizingGate",
      displayName: "authorizingGate",
      pluralDisplayName: "authorizingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityProofingSupportsRequest = defineLink({
  apiName: "identityProofingSupportsRequest",
  one: {
    object: objIdentityProofingRecord,
    metadata: {
      apiName: "supportedRequests",
      displayName: "supportedRequests",
      pluralDisplayName: "supportedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInteragencyRequest,
    metadata: {
      apiName: "supportingProofing",
      displayName: "supportingProofing",
      pluralDisplayName: "supportingProofing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisclosureReviewEvaluatesRequest = defineLink({
  apiName: "disclosureReviewEvaluatesRequest",
  one: {
    object: objDisclosureReview,
    metadata: {
      apiName: "evaluatedRequests",
      displayName: "evaluatedRequests",
      pluralDisplayName: "evaluatedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInteragencyRequest,
    metadata: {
      apiName: "evaluatingReview",
      displayName: "evaluatingReview",
      pluralDisplayName: "evaluatingReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditTrailCoversConsentGate = defineLink({
  apiName: "auditTrailCoversConsentGate",
  one: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "coveredGates",
      displayName: "coveredGates",
      pluralDisplayName: "coveredGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsentGate,
    metadata: {
      apiName: "coveringEntry",
      displayName: "coveringEntry",
      pluralDisplayName: "coveringEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNonresidentAddressLinkedToIdentity = defineLink({
  apiName: "nonresidentAddressLinkedToIdentity",
  one: {
    object: objNonresidentAddressRecord,
    metadata: {
      apiName: "linkedIdentityRecords",
      displayName: "linkedIdentityRecords",
      pluralDisplayName: "linkedIdentityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityProofingRecord,
    metadata: {
      apiName: "linkedAddressRecord",
      displayName: "linkedAddressRecord",
      pluralDisplayName: "linkedAddressRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mynumberPlatformBoundaryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mynumberPlatformBoundaryGovernedRecords",
      displayName: "mynumberPlatformBoundaryGovernedRecords",
      pluralDisplayName: "mynumberPlatformBoundaryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsentGate,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "mynumberPlatformBoundaryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mynumberPlatformBoundaryDomainItems",
      displayName: "mynumberPlatformBoundaryDomainItems",
      pluralDisplayName: "mynumberPlatformBoundaryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsentGate,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionGrantConsentGate = defineCreateObjectAction({
  objectType: objConsentGate,
  apiName: "grant-consent-gate",
  displayName: "Grant Consent Gate",
  description: "Activates a consent gate, transitioning it from DRAFT to ACTIVE state and recording the egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateStatus: reqStr(),
    consentScope: reqStr(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeConsentGate = defineCreateObjectAction({
  objectType: objConsentGate,
  apiName: "revoke-consent-gate",
  displayName: "Revoke Consent Gate",
  description: "Revokes an active consent gate, setting its status to REVOKED and blocking further data access.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateStatus: reqStr(),
    consentScope: reqStr(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteIdentityProofing = defineCreateObjectAction({
  objectType: objIdentityProofingRecord,
  apiName: "complete-identity-proofing",
  displayName: "Complete Identity Proofing",
  description: "Marks an identity proofing record as verified, computing the validation digest and setting the assurance level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proofingMethod: reqStr(),
    assuranceLevel: reqInt(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitDisclosureReview = defineCreateObjectAction({
  objectType: objDisclosureReview,
  apiName: "submit-disclosure-review",
  displayName: "Submit Disclosure Review",
  description: "Submits a disclosure review for evaluation against the DMN decision table, computing the risk score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewOutcome: reqStr(),
    riskScore: reqDbl(),
    reviewerRole: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillInteragencyRequest = defineCreateObjectAction({
  objectType: objInteragencyRequest,
  apiName: "fulfill-interagency-request",
  displayName: "Fulfill Interagency Request",
  description: "Transitions an interagency request from UNDER_REVIEW to FULFILLED, contingent on consent and proofing gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestingAgencyCode: reqStr(),
    holdingAgencyCode: reqStr(),
    informationCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeclareNonresidentAddress = defineCreateObjectAction({
  objectType: objNonresidentAddressRecord,
  apiName: "declare-nonresident-address",
  displayName: "Declare Nonresident Address",
  description: "Records a new nonresident address declaration, deactivating any prior current declaration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    declaredAddress: reqStr(),
    isCurrent: reqBool(),
    declaredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
