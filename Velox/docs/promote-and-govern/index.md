---
title: "Configuration lifecycle"
description: "Move Velox configuration through controlled export, validation, promotion and recovery."
sidebar_position: 10
classification: public
status: approved
owner: Cam Hart
keywords: [configuration lifecycle, promotion, governance, rollback]
---

Start in Test, compare the modules with Production, then promote the changes you have checked. Keep the information you would need to restore the previous configuration.

## Lifecycle

1. Identify the changed module and its [dependencies and relationships](dependencies-and-relationships.md).
2. Complete representative test execution and record the approved scope.
3. [Export and package](export-and-package.md) a controlled `.CFG` artefact, or use the context-to-context promotion command.
4. [Import and validate](import-and-validate.md) in the intended target context.
5. [Compare and verify](compare-and-verify.md) structure, environment values and behaviour.
6. [Promote configuration](promote-configuration.md) during an approved change window.
7. Retain evidence and be ready to [roll back and recover](rollback-and-recovery.md).

Promote module settings with a configuration package. Plan separate changes for executables, database schema or partner systems if the Flow needs them.

Use [configuration templates](configuration-templates.md) for the product mechanics and [governance, approvals and evidence](governance-approvals-and-evidence.md) for the minimum change record.
