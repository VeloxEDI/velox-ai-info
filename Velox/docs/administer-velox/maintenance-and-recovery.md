---
title: "Maintain and recover Velox configuration"
description: "Plan coordinated backups, retention, maintenance and recovery"
sidebar_position: 60
slug: /administration/maintenance-and-recovery
classification: public
status: approved
owner: Cam Hart
keywords: [maintenance, backup, recovery]
---

Plan how to restore the configuration and log databases, business data, application files and certificates together. Before you resume processing, check which files and messages have already reached their destinations.

1. Inventory the configuration context, databases, runtime folders, service identities and external dependencies.
2. Disable new processing and allow or deliberately stop active work.
3. Create coordinated backups using database- and filesystem-approved tools; record versions and timestamps.
4. Test restoration in an isolated environment at the frequency required by policy.
5. Perform retention, certificate, log or configuration maintenance only after confirming ownership and current activity.
6. Restart or refresh, run a controlled Flow and verify logs before re-enabling work.

Choose one recovery point for the databases and files. Keep the incident logs. After the restore, identify which files, messages and transactions reached other systems after that point before you resume processing.

- [Collect diagnostics](../operate-and-troubleshoot/diagnostics.md)
- [Upgrade Velox](../install-and-upgrade/upgrade/index.md)
