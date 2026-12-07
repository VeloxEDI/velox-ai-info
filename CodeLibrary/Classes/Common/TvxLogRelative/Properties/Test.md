---
title: Test
description: Reports the inherited per-object test execution context that native Velox code propagates through related child and component objects.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, test-mode, execution-context, read-only]
---

```Delphi
property Test: Boolean read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxDBDef;
begin
  // Reports the per-object test execution context that Velox code propagates through related child and component objects.
  // Use this in a Map with a database source Definition.
  Data := Source;
  if Data = nil then Exit;
  if Data.Test then
    Value := 'Test'
  else
    Value := 'Production';
end;
```

### Usage

Reports the per-object test execution context that Velox code propagates through related child and component objects.

- Use it to branch presentation or defensive script logic, not as an authorisation or proof that all side effects are isolated.
- Test mode can still access databases, files and external services according to module configuration; validate the destinations separately.
- Because Velox propagation occurs on parent/owner lifecycle paths, do not cache this value across module reassignment.

### Additional Technical Info

`Test` reports whether this Velox object is operating in its native test context. The Code Library exposes the property as read-only even though native code has a setter.

A `TvxLogRelative` copies `Test` from a compatible owner during construction and from a compatible parent when its parent changes. Native `SetTest` stores the Boolean and recursively assigns it to all `TvxLogRelative` children and owned components. `Reset` deliberately does not clear the value.

When [`Log`](Log.md) must create a private `TvxLog`, it copies this value into that log.

It can also differ from the global `TestMode` configuration value if native orchestration supplied a particular object context.

#### Related entries

- [`Log`](Log.md) explains how the value reaches a private log.
- [`TestMode`](../../../../Variables/Config/TestMode.md) is the separate global configuration variable.

### Additional AI Info

Use `Data.Test` with the `TvxLogRelative` receiver illustrated here. The example obtains `Data` from [Source](../../../../Variables/Modules/Source.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
