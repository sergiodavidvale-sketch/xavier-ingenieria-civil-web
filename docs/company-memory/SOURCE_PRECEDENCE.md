# FRACXA — Source Precedence

Use this hierarchy whenever two sources disagree.

**Current dated direction (2026-11-25):** the user selected Notaría 20's draft **DOC-019 FRACXA** as the **working proposal** replacing prior internal founder briefs (DOC-002/004 and V06/DOC-018). This is a *choice of draft*, not an official signed or registered result. **Verified identity source data remain preferred for correcting obvious CURP/name transcription mistakes**. An actual executed deed/official authorization later supersedes every draft.

## 1. Official / executed sources

Highest precedence.

Examples:

- signed notarial deed;
- official denomination authorization;
- Public Registry evidence;
- SAT-issued corporate records;
- authority-issued registration evidence.

Status should normally be `EXECUTED` or `OFFICIAL`.

## 2. Advisor-validated current sources

Professional advice or drafts explicitly validated by the relevant notary, accountant, labor advisor, or other competent professional.

Use only within the advisor's scope.

## 3. Founder-approved current internal sources

Examples:

- current constitution brief;
- current notary instruction brief;
- documented founder decisions.

Status: `INTERNALLY_APPROVED`.

## 4. Repository summaries

Markdown summaries in `docs/company-memory/`.

These exist for continuity and retrieval. They should mirror higher-precedence sources and must be updated when those sources change.

## 5. Working notes / chat context / drafts

Lowest precedence.

Useful for exploration but not authoritative.

## Conflict protocol

When a conflict appears:

1. Do not silently reconcile it.
2. Identify the competing sources.
3. Apply this precedence hierarchy.
4. If neither source clearly prevails, mark the item `PENDING`.
5. Record the unresolved issue in `OPEN_ITEMS.md`.
6. Update `CURRENT_STATE.md` only after the conflict is resolved.
7. Never overwrite an official fact with a chat-derived assumption.

## Supersession rule

When a new source replaces an older one:

- keep the historical record;
- mark the old entry `SUPERSEDED` in `DOCUMENT_REGISTER.md`;
- identify the replacement;
- update affected summaries and decisions.

## External-source nuance: notary intake materials (NTR-001)

A notary's **blank form** or information sheet is a relevant external source for what that office asks applicants to supply, but is **not itself**:

- a founder-approved choice;
- proof that the proposed company was incorporated;
- proof of authorization from Secretaría de Economía;
- an official SAT requirement;
- a signed/advisor-approved legal opinion;
- a payment receipt.

When comparing external quotes, retain both original values and create an unresolved item; do not average or silently choose one. Legal/fiscal assertions must be distinguished from notary-office procedural requests and checked with the competent professional or primary authority before being promoted to `OFFICIAL`.

When a current internal brief is revised, mark the earlier **edition** `SUPERSEDED` while preserving unrelated current corporate-background sources.
