---
title: NotifyEmail
description: Returns or configures the resolved non-error notification-recipient text for the current flow.
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - classes
  - flow
  - email
---

```Delphi
property NotifyEmail: String read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // NotifyEmail returns or configures the resolved non-error notification-recipient text for the current flow.
  Value := Action.NotifyEmail;
end;
```

### Usage

`NotifyEmail` returns or configures the resolved non-error notification-recipient text for the current flow.

**Behaviour**

The resolved result can vary with setup and local values. Assignment does not switch default mode, send a notification, validate recipients or persist the module. In default mode, a write intentionally appears ineffective because the custom field is cleared and the next read resolves setup again.

Actual delivery depends on configured send-status categories and later mail/log handling. The fact that the current status category selects this property does not guarantee that any message will be sent or accepted.

**Important usage notes**

- GET/POST or business success semantics are not inferred from this recipient property.
- Tag expansion can yield empty/malformed text when local values are missing.
- Recipient text can be sensitive operational information; do not echo it to external callers.
- An empty string is not by itself a complete notification-disable policy.

### Additional Technical Info

`NotifyEmail` returns recipient text used for OK, warning, issue, duplicate and cancelled log-status categories. It resolves either global setup or action-specific text according to the flow's non-`UseDefaultEmail` setting.

At runtime the getter processes Velox tags with current action locals. During component loading/saving it exposes the raw action field.

When default email is enabled, the getter processes the global setup NotifyEmail and the setter clears the action-specific field regardless of the supplied value. When default email is disabled, it processes/stores the action-specific field.

**Related entries**

- [`AdminEmail`](AdminEmail.md) — error/unset recipient resolution.
- [`Locals`](../../../../Variables/Locals/Locals.md) — tag-value source.
- [`TvxActionMan`](../../TvxActionMan.md) — owning flow manager.

### Additional AI Info

Use `Action.NotifyEmail` with the `TvxActionMan` receiver illustrated here. The example accesses it through [Action](../../../../Variables/Modules/Action.md). The Code Library also has `NotifyEmail` on `TvxSetup`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
