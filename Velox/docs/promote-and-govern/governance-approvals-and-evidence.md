---
title: "Govern configuration changes"
description: "Record who approved a change, which Flows it affects, how to test it and how to restore the previous settings."
sidebar_position: 90
classification: public
status: approved
owner: Cam Hart
keywords: [change governance, approval, evidence, audit]
---

Record what will change, which integrations use it and who can approve it under your organisation’s change process.

## Minimum change record

| Area | Record |
| --- | --- |
| Identity | Change/release identifier, owner, implementer, approver and window. |
| Source/target | Velox version, source and target contexts, affected services and external systems. |
| Scope | Root module names/FIDs, complete dependency list and target-owned items deliberately retained. |
| Artefact | `.CFG` filename, size, checksum, storage location/classification and source test evidence. |
| Import choices | Every non-**Same** action, including reasons for **Update**, **Add Duplicate** or **Ignore**. |
| Validation | Structural comparison, target-specific settings, runtime test, Flow/Transport/API result and monitoring period. |
| Recovery | Backup/prior package, disable/stop point, rollback steps and external-effect reconciliation owner. |

Sanitise evidence. Do not place passwords, tokens, private keys, raw customer payloads or an entire `.CFG` file into a general ticket. Prefer identifiers, timestamps, redacted excerpts and governed artefact references.

List every shared module, Connection, schedule, monitor or gateway route the change affects. Identify any files or messages it could send and whether the receiver can handle them. Update the change record if the work changes.
