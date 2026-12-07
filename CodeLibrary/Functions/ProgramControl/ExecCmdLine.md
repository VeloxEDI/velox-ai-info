---
title: "ExecCmdLine"
description: "Starts a hidden Windows process from one CreateProcess command line and returns immediately with the creation result."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-11-16T23:15:15Z"
keywords:
  - velox
  - scripting
  - program-control
  - process
  - windows
  - security
---

```Delphi
function ExecCmdLine(const CmdLine: string): Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // ExecCmdLine starts a hidden Windows process from one CreateProcess command line and returns immediately with the creation result.
  if not ExecCmdLine('"C:\Tools\Importer.exe" --input "C:\Data\orders.json"') then
  begin
    LogError('Windows could not create the importer process.');
    Exit;
  end;
  Value := 'Importer started';
end;
```

### Usage

`ExecCmdLine` starts a hidden Windows process from one CreateProcess command line and returns immediately with the creation result.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `CmdLine` | `string` | Complete executable-and-arguments command line. Quote the executable path and each argument according to the target program's Windows command-line parser. |

**Returns**

Returns the Boolean result from Windows `CreateProcessW`: `True` means a process was created; `False` means process creation failed. `True` does not mean that the child completed, accepted its input or performed useful work.

No Windows error code or message is exposed by this function. If the caller needs completion status, use [`ExecCmdLineAndWait`](ExecCmdLineAndWait.md), while accounting for that function's sentinel and timeout behaviour.

### Additional Technical Info

`ExecCmdLine` asks Windows to create a process from one complete command-line string and returns as soon as creation succeeds or fails. It neither waits for the child nor reports its eventual exit code. The Velox wrapper requests a hidden initial window and always starts the child in the identity and session of the current Designer or service process.

This function crosses an operating-system security boundary. Build `CmdLine` only from trusted, validated executable paths and arguments; do not concatenate untrusted mapping data into a command. It does not execute a process as part of documentation validation.

**Command-line parsing and security**

With `lpApplicationName=nil`, Windows derives the executable from the first whitespace-delimited portion of the command line. An executable path containing spaces must be quoted. Ambiguous unquoted paths can cause Windows to search for and start a different executable, which is both a correctness and security risk.

Argument parsing after process creation belongs to the child program and is not standardised across all Windows applications. Quote and escape arguments for that specific program. Shell metacharacters are not interpreted unless the selected executable is itself a command processor such as `cmd.exe` or PowerShell.

The service build normally runs under a service account and in a non-interactive session. Mapped drives, user profiles, credentials, environment variables, network access and UI behaviour can therefore differ from an interactive Designer run.

On creation failure the native helper returns `False`, but its local `PROCESS_INFORMATION` record was not initialised. Those fields can contain indeterminate values.

The wrapper does not call `GetLastError`, log the failed command or return diagnostic details. Add suitable Velox logging around the result, but avoid logging secrets embedded in arguments.

**Further reading**

- [Microsoft Learn: `CreateProcessW`](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessw)

### Additional AI Info

When choosing a companion entry for `ExecCmdLine`, consider [ExecCmdLineAndWait](ExecCmdLineAndWait.md) — starts a hidden Windows process, waits at most one hour and returns its DWORD exit code or Velox's failure sentinel.

<small>Created 2026-07-15</small>
