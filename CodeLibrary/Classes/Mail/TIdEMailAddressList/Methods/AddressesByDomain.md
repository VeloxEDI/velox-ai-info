---
title: AddressesByDomain
description: Clears a separate destination list and fills it with Text-round-tripped copies whose derived domains compare equal case-insensitively.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, email-address, domain, filter, destructive]
---

```Delphi
procedure AddressesByDomain(AList: TIdEMailAddressList;
  const ADomain: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleSource: TIdEMailAddressList;
  Target: TIdEMailAddressList;
begin
  // Clears a separate destination list and fills it with Text-round-tripped copies whose derived domains compare equal case-insensitively.
  // Run in an event with an email message.
  if Email = nil then Exit;
  SampleSource := Email.Recipients;
  if SampleSource = nil then Exit;
  // Run in an event with an email message.
  if Email = nil then Exit;
  Target := Email.CCList;
  if Target = nil then Exit;
  if (Target <> nil) and (Target <> SampleSource) then
    SampleSource.AddressesByDomain(Target, 'example.invalid');
end;
```

### Usage

`AddressesByDomain` clears a separate destination list and fills it with Text-round-tripped copies whose derived domains compare equal case-insensitively.

### Additional Technical Info

| Parameter | Meaning |
|---|---|
| `AList` | Borrowed destination list. It must be non-nil and must not be the source object. |
| `ADomain` | Comparison text. It is not trimmed, normalized or validated. |

The first operation is `AList.Clear`. There is no nil guard, so nil fails immediately. More critically, passing the source as `AList` clears it before the loop obtains any entries; the method returns with the source empty. Always use a distinct destination.

Matching reads each item's [`Domain`](../../TIdEMailAddressItem/Properties/Domain.md), which splits raw `Address` at the last at-sign. Addresses with no at-sign have empty domain and therefore match an empty `ADomain`.

`AnsiCompareText` is case-insensitive and locale-aware rather than an explicit invariant DNS comparison. The parameter is not lowercased. For deterministic domain policy, canonicalize valid domains independently before this call.

For each match the method adds a destination item and assigns its [`Text`](../../TIdEMailAddressItem/Properties/Text.md) from the source's formatted `Text`. This parse/format round-trip does not preserve item identity and can normalize comments, spacing, quoting or malformed content. It differs from [`AddItems`](AddItems.md), which copies raw Address and Name fields.

The operation is non-transactional. Destination contents are destroyed before scanning. An exception can leave it empty or partially populated, and target owner callbacks can observe intermediate changes. Use a separately owned staging list and swap at a higher level when replacement must be atomic.

It did not execute SMTP or runtime mail code.

**Further reading**

- [Indy upstream: `TIdEMailAddressList.AddressesByDomain`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdEMailAddress.pas) - clear-first filtering and Text-copy implementation.

### Additional AI Info

Generate `TIdEMailAddressList.AddressesByDomain` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use [TIdEMailAddressList](../../TIdEMailAddressList.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
