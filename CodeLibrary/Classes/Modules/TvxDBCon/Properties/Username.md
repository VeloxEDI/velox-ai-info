---
title: Username
description: Reads or changes the database username stored on this Velox connection module.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, database, username, authentication]
---

```Delphi
property Username: String read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Reads or changes the database username stored on this Velox connection module.
  if DBCon <> nil then
    Value := DBCon.Username <> ''
  else
    Value := False;
end;
```

### Usage

Reads or changes the database username stored on this Velox connection module.

**Security, errors and quirks**

- A username is not proof of the authenticated database principal or its permissions.
- Avoid logging/returning infrastructure identities; they can aid reconnaissance even without a password.
- Do not accept arbitrary caller-controlled usernames as a substitute for application-level authorisation.
- Tag resolution can make the effective connection identity differ from stored text.

### Additional Technical Info

`Username` is the stored database authentication identity applied when Velox configures a new connection.

It can be empty or ignored for integrated/Windows authentication; the non-SQL authentication type determines how the driver uses it.

Assignment neither authenticates nor changes an existing connected session. It does not validate identity, permissions or save configuration; it affects a later connection after appropriate disconnect/reconnect.

**Related entries**

- [`PasswordEncrypted`](PasswordEncrypted.md) — stored credential ciphertext.
- [`Hostname`](Hostname.md) and [`Database`](Database.md) — target endpoint.
- [`DisconnectDatabase`](../Methods/DisconnectDatabase.md) — closes an existing authenticated session.

### Additional AI Info

Use `DBCon.Username` with the `TvxDBCon` receiver illustrated here. The example accesses it through [DBCon](../../../../Variables/Modules/DBCon.md). The Code Library also has `Username` on `TvxHTTP`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
