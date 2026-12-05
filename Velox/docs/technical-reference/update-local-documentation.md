---
title: "Update your local Velox documentation"
description: "Identify how your installation receives Help updates and verify the scripting reference in Designer."
sidebar_position: 100
classification: public
status: review-required
owner: Cam Hart
keywords: [update documentation, Update Velox Data, Code Library refresh, ProgramData]
---

First identify how this instance receives its Help files. The public scripting reference can be newer than the copy installed on your host.

## Instances deployed from release packages

Help is part of the instance release. In Velox Manager, check the installed instance and selected release. Use your approved [instance update procedure](../install-and-upgrade/upgrade/upgrade-procedure.md) when a newer release is required. If the expected entry is still missing, check the instance data folder and the installed release before changing files.

## Older installations maintained through Git

Use the following steps only when the installation owner confirms that this environment still uses managed Git checkouts and supplies `_Update Velox Data from GIT.bat`. The default script location on those installations is `C:\ProgramData\Velox\_Update Velox Data from GIT.bat`.

### What the legacy script replaces

The script runs Git fetch, hard reset and clean operations in the managed Config, Data, Excel, Help, Schema (Velox and VeloxJSON) and Script checkouts. It discards edits to tracked files and removes untracked files, including ignored files, in those folders. Check the paths in the installed script before running it. Do not store local/customer work or hand-edited documentation there.

### Before running the legacy script

1. Confirm no approved local change is waiting to be moved to its governed source repository.
2. Close Designer Help/Code Library views and tools using managed files.
3. Ensure Git/network access and sufficient disk space are available.
4. Follow your organisation's change process because schemas/scripts/templates as well as Help are refreshed.

### Run the script and verify

1. Right-click the script and select **Run as administrator**, as required by the installed ProgramData permissions.
2. Review each checkout's fetch/reset/clean output. Do not rely only on the final `Velox Data updated!` message if an earlier Git command failed.
3. Reopen Designer and select **Help > Code Library**, then choose **Refresh** where needed.
4. Search for a known entry, open its Markdown and confirm the generated hierarchy loads. Inherited members can resolve beneath ancestor paths; the hidden generated `Classes/Common` branch is intentionally absent from navigation.
5. Verify any updated schemas/scripts/templates before using them in production work.

If the update fails, record the affected checkout path, command/error, current branch/remote state and timestamp. Do not delete/reclone the managed folders until the installation/update owner confirms the recovery. See [Code Library troubleshooting](../operate-and-troubleshoot/code-library-troubleshooting.md).
