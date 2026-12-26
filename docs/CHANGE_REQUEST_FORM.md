# Change Request (CR) Form

**Project Title:** Design and Development of a Multi-Hotel Booking and Management Platform  
**Course:** Software Configuration Management (SCM) – AASTU, Department of Software Engineering  
**Group:** Group 7  
**Configuration Item ID:** `DOC-008`  
**Version:** 1.0.0  
**Effective Date:** December 26, 2026  

---

## Instructions
In accordance with Section 8 of [`docs/SCMP.md`](SCMP.md), any proposed modification to a controlled or baselined Configuration Item (CI) must be documented using this Change Request Form before implementation. Completed CR forms are stored in `docs/change-requests/CR-XXX.md` and logged in `docs/CHANGE_LOG.md`.

---

## Change Request Template

| Field | Entry |
|:---|:---|
| **CR ID** | `CR-XXX` |
| **Submission Date** | `YYYY-MM-DD` |
| **Requested By (Name / Role)** | `<Team Member Name / Role>` |
| **Target Baseline** | `<e.g., BL1 / BL2 / Release v1.1>` |
| **Priority** | `<Low / Medium / High / Critical>` |
| **Change Type** | `<Enhancement / Defect Fix / Documentation / Refactor>` |
| **Affected CI(s)** | `<CI IDs and File Paths>` |
| **Linked GitHub Issue / PR** | `<Issue # / Branch Name / PR #>` |

### 1. Change Description
> *Describe clearly what needs to be added, modified, or corrected.*

### 2. Reason / Business Justification
> *Explain why this change is required and which requirement (`FR-XX` / `NFR-XX`) or defect motivates it.*

### 3. Impact Analysis
- **Scope & Functional Impact:** `<Impact on existing UI, data, or requirements>`
- **Schedule & Effort Estimate:** `<Estimated effort / target milestone>`
- **Risk Assessment:** `<Regression risks and mitigation steps>`
- **Test Cases Affected:** `<e.g., TC-01..TC-08>`

### 4. Change Control Board (CCB) Decision
| Review Role | Decision | Date | Remarks |
|:---|:---|:---|:---|
| **Configuration Manager** | `<Approved / Rejected / Deferred>` | `YYYY-MM-DD` | `<Notes>` |
| **Project Manager / Lead** | `<Approved / Rejected / Deferred>` | `YYYY-MM-DD` | `<Notes>` |

### 5. Implementation & Verification Sign-Off
- **Implemented By / Branch:** `<Developer Name / feature/...>`
- **Verification Evidence:** `<Test cases passed, commit hash>`
- **Closed Date:** `YYYY-MM-DD`
