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
  description: "Common governed interface for cloud-itonami/app-itonami-open-jpn-mynumber under ADR-2608130100 and ADR-0093.",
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

export const objConsentGate = defineObject({
  apiName: "ConsentGate",
  displayName: "Consent Gate",
  pluralDisplayName: "Consent Gates",
  description: "A consent authorization record that must exist before any personal data moves across a platform boundary, modelled from the Myna Portal API consent specification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    consentId: str(),
    requesterOrgId: str(),
    purposeCode: str(),
    isGranted: bool(),
    grantedAt: ts(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityProofingRecord = defineObject({
  apiName: "IdentityProofingRecord",
  displayName: "Identity Proofing Record",
  pluralDisplayName: "Identity Proofing Records",
  description: "An identity verification record produced by the identity-proofing BPMN process, tracking the level and method of proofing performed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proofingId: str(),
    proofingMethod: str(),
    proofingLevel: int(),
    isVerified: bool(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosureReview = defineObject({
  apiName: "DisclosureReview",
  displayName: "Disclosure Review",
  pluralDisplayName: "Disclosure Reviews",
  description: "A review record for an information disclosure request, governed by the disclosure-risk DMN decision table.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewId: str(),
    riskScore: dbl(),
    decisionOutcome: str(),
    reviewedAt: ts(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInteragencyRequest = defineObject({
  apiName: "InteragencyRequest",
  displayName: "Interagency Information Request",
  pluralDisplayName: "Interagency Information Requests",
  description: "An information request between government agencies, modelled from the interagency-information-request BPMN process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestId: str(),
    sourceAgencyCode: str(),
    targetAgencyCode: str(),
    dataCategory: str(),
    submittedAt: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditTrailEntry = defineObject({
  apiName: "AuditTrailEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "An immutable audit log entry recording a state transition or data access event, required by the platform boundary specification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    actorId: str(),
    actionCode: str(),
    occurredAt: ts(),
    isTamperEvident: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNonresidentAddressRecord = defineObject({
  apiName: "NonresidentAddressRecord",
  displayName: "Nonresident Address Record",
  pluralDisplayName: "Nonresident Address Records",
  description: "A record tracking nonresident address declarations, modelled from the nonresident-address BPMN process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    addressRecordId: str(),
    prefectureCode: str(),
    isNonresident: bool(),
    declaredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkConsentGateAuthorizesDisclosure = defineLink({
  apiName: "consentGateAuthorizesDisclosure",
  one: {
    object: objConsentGate,
    metadata: {
      apiName: "authorizedReviews",
      displayName: "authorizedReviews",
      pluralDisplayName: "authorizedReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureReview,
    metadata: {
      apiName: "authorizingGate",
      displayName: "authorizingGate",
      pluralDisplayName: "authorizingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityProofingEnablesRequest = defineLink({
  apiName: "identityProofingEnablesRequest",
  one: {
    object: objIdentityProofingRecord,
    metadata: {
      apiName: "enabledRequests",
      displayName: "enabledRequests",
      pluralDisplayName: "enabledRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInteragencyRequest,
    metadata: {
      apiName: "enablingProofing",
      displayName: "enablingProofing",
      pluralDisplayName: "enablingProofing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisclosureReviewGeneratesAudit = defineLink({
  apiName: "disclosureReviewGeneratesAudit",
  one: {
    object: objDisclosureReview,
    metadata: {
      apiName: "generatedAuditEntries",
      displayName: "generatedAuditEntries",
      pluralDisplayName: "generatedAuditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "generatingReview",
      displayName: "generatingReview",
      pluralDisplayName: "generatingReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInteragencyRequestTriggersAudit = defineLink({
  apiName: "interagencyRequestTriggersAudit",
  one: {
    object: objInteragencyRequest,
    metadata: {
      apiName: "triggeredAuditEntries",
      displayName: "triggeredAuditEntries",
      pluralDisplayName: "triggeredAuditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "triggeringRequest",
      displayName: "triggeringRequest",
      pluralDisplayName: "triggeringRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNonresidentAddressInfluencesDisclosure = defineLink({
  apiName: "nonresidentAddressInfluencesDisclosure",
  one: {
    object: objNonresidentAddressRecord,
    metadata: {
      apiName: "influencedReviews",
      displayName: "influencedReviews",
      pluralDisplayName: "influencedReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureReview,
    metadata: {
      apiName: "influencingAddressRecord",
      displayName: "influencingAddressRecord",
      pluralDisplayName: "influencingAddressRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGrantConsentGate = defineCreateObjectAction({
  objectType: objConsentGate,
  apiName: "grant-consent-gate",
  displayName: "Grant Consent Gate",
  description: "Records an affirmative consent grant, setting isGranted to true and stamping grantedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    consentId: reqStr(),
    requesterOrgId: reqStr(),
    purposeCode: reqStr(),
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
  description: "Revokes an active consent gate, setting isGranted to false and logging the revocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    consentId: reqStr(),
    requesterOrgId: reqStr(),
    purposeCode: reqStr(),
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
  description: "Marks an identity proofing record as verified and stamps verifiedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proofingId: reqStr(),
    proofingMethod: reqStr(),
    proofingLevel: reqInt(),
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
  description: "Initiates a disclosure review by computing the risk score via the DMN decision table and recording the decision outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewId: reqStr(),
    riskScore: reqDbl(),
    decisionOutcome: reqStr(),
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
  description: "Marks an interagency information request as fulfilled and records the fulfillment timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestId: reqStr(),
    sourceAgencyCode: reqStr(),
    targetAgencyCode: reqStr(),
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
  description: "Records a nonresident address declaration with the associated prefecture code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    addressRecordId: reqStr(),
    prefectureCode: reqStr(),
    isNonresident: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
