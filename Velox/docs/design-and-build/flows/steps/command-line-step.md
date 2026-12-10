---
title: "Configure a Command Line step"
description: "Configure executable, parameters, optional credentials, shell mode, waiting, exit handling and delay for a Flow command."
sidebar_position: 80
classification: public
status: approved
owner: Cam Hart
keywords: [Command Line step, ShellExecute, process, exit code, service account]
---

Use a Command Line step to start an approved program on the Designer or service host. Check the command after tags are replaced. **Test Run** starts the real program.

<span id="settings"></span>

## Technical reference

| Setting | Default | Runtime effect |
| --- | --- | --- |
| **Command line** | Empty | Executable/command text after Velox tag processing. Use an approved absolute executable path. |
| **Parameters** | Empty | Tag-processed argument text. Validate and quote untrusted values; do not concatenate arbitrary payload text into a shell. |
| **Use Windows Shell Execute** | Cleared | Selects the Windows shell execution path instead of the direct process path. Shell associations add environment-dependent behaviour. |
| **User name / password / domain** | Empty | Optional alternate run-as identity. Password uses Velox encrypted persistence, but least privilege and configuration access controls still apply. Prefer the governed service identity where possible. |
| **Wait for command to finish** | Cleared | Waits for completion so applicable exit failure can affect the Flow. If cleared, later steps can run while the child process is still active and its eventual result is not a synchronous Flow result. |
| **Delay (secs)** | `0` seconds | Sleeps after starting/completing the command. It is not a readiness or success check. |

<span id="safe-procedure"></span>

## Run a command from a Flow

1. Enter the full path to the program. Enter its arguments under **Parameters**. If an argument contains a space, check how the target program expects it to be quoted.
2. Select **Use Windows Shell Execute** if Windows must resolve a file association. Otherwise use the program path.
3. Select **Wait for command to finish** if the next step needs the program’s output. Leave the delay at zero unless you need a separate pause.
4. Run one sample under the service account. Check the program’s output and the next Flow step. If the Flow fails, find out whether the program already completed its work before you run it again.

See [File Router and Command Line](../file-routing-and-commands.md) and [step order](../runtime/ordering-concurrency-and-transactions.md).
