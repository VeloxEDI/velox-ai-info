---
title: "Install Velox"
description: "Plan, install, configure and verify a Velox environment"
sidebar_position: 10
slug: /installation/
classification: public
status: review-required
owner: Cam Hart
keywords: [installation, setup, administrator]
---

Run `VeloxSetup.exe` to install Velox Manager on the Windows host. Then open Manager to deploy and verify an instance. For an installation maintained by another deployment method, follow its package instructions.

## Installation path

1. Check the [installation prerequisites](plan/prerequisites.md) and [deployment architecture](plan/deployment-architecture-and-ports.md).
2. [Configure service accounts](plan/service-accounts.md) and review [runtime folders](plan/runtime-folders.md).
3. [Install the Velox platform](install/install-velox.md) on the target Windows host.
4. Check the instance’s [database assignments](install/configure-databases.md) and [services](install/configure-services.md).
5. [Verify the installation](install/verify-installation.md) before enabling production work.

For an existing environment, follow [Upgrade Velox](upgrade/index.md). Do not substitute a clean-install procedure for an upgrade.

Use [installation and upgrade troubleshooting](troubleshooting.md) when an infrastructure, database, service or post-upgrade check fails.

## Evidence to retain

Keep the release identifier, package source and checksum with the installation record. Add the backup locations, service account names and result of the first Test run. Leave out passwords and private keys.
