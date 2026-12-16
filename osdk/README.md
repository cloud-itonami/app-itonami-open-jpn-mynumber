<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-open-jpn-mynumber — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-open-jpn-mynumber-v1`
- **Display Name**: My Number Platform Boundary Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mynumberPlatformBoundaryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mynumberPlatformBoundaryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 13 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ConsentGate` (PK: `entityId`) — A governed consent boundary that mediates access to My Number platform data between requesting and holding agencies.
- `IdentityProofingRecord` (PK: `entityId`) — A record tracking the identity verification lifecycle for a subject against the Local Authentication Platform.
- `InteragencyRequest` (PK: `entityId`) — A formal request between government agencies for information provision under the My Number platform boundary.
- `DisclosureReview` (PK: `entityId`) — A review record evaluating whether a disclosure request satisfies risk and legal criteria under the DMN decision table.
- `AuditTrailEntry` (PK: `entityId`) — An immutable audit log entry recording state transitions and access events across the My Number platform boundary.
- `NonresidentAddressRecord` (PK: `entityId`) — A record tracking address declarations for nonresident individuals under the My Number platform boundary.
