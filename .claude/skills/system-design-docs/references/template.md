# System Design: <Product name>

*Written <date> from <commit / brief / sources>. Figures marked **(assumption)** are not measured or given; confirm and replace them.*

## Contents
<numbered list of the sections below>

---

## 1. What the product does
Who uses it and what each group does with it, in a few short bullets. What it replaces.

## 2. The end goal
The single sentence that defines success, then the priorities it implies, in order. These drive later trade-offs.

## 3. Core features
| Area | Features | Module / app |
|---|---|---|

## 4. Expected users and traffic
| Population | Size | Pattern (peaks, devices, read/write) |
|---|---|---|

State the **design point**: the peak to size for, and why.

## 5. Technical constraints
- **Data residency and law:**
- **Team and operations:**
- **Stack (fixed choices):**
- **Connectivity and devices:**
- **Outside services and their failure impact:**

---

## 6. High-level system architecture
Mermaid diagram: people, the system's parts, data stores, outside services. Then:
- **Shape:** monolith, modular monolith or services, and why.
- **Trust boundaries:** a numbered list.

## 7. Detailed system design
Subsections for each part that has real logic. For example: request path, identity and sign-in, the core workflow (state diagram), background work (queued / scheduled / still in the request), domain-specific engines, audit.

## 8. Database design
- Engine and why; model count per module.
- Main table groups, in a table with notes.
- **Suggestions in priority order**, each with its trigger (partitioning, indexes, constraints, roles, backups and PITR).

## 9. API and service boundaries
- **Internal:** each module, what it owns and what it exposes.
- **External:** each contract (direction, protocol, auth, versioning, limits).
- **When to split** a module into a service, and the likely first candidates.

## 10. Scaling considerations
- Where the load is.
- Steps, cheapest first.
- Known limits and watch points, as a table: item, today, act when.

## 11. Infrastructure recommendations
- **Now:** in priority order (backups, scheduled jobs, monitoring, secrets, logs).
- **Next:** growth or high availability.
- **Not recommended now:** and why.

## 12. Open decisions
| Decision | Owner | Status |
|---|---|---|

---

## Keeping this current
Which changes require a refresh, and how to run it.
