---
title: "LoadAndHashFile"
description: "Reads a file and returns an uppercase MD5 hexadecimal digest of its complete byte content."
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - file
  - md5
  - hash
---

```Delphi
Function LoadAndHashFile( const aFileName : string) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // LoadAndHashFile reads a file and returns an uppercase MD5 hexadecimal digest of its complete byte content.
  Value := LoadAndHashFile('C:\VeloxExamples\fictional-order.edi');
end;
```

### Usage

`LoadAndHashFile` reads a file and returns an uppercase MD5 hexadecimal digest of its complete byte content.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aFileName` | `string`, `const` | File to open in Velox process identity. Relative paths use the process's current path context; use an unambiguous governed path in production. |

**Returns**

A 32-character uppercase MD5 value using characters `0-9` and `A-F`. An empty file returns the standard empty-byte MD5 value `D41D8CD98F00B204E9800998ECF8427E`; it does not return an empty string.

**Behaviour**

- File bytes are hashed exactly; no text decoding, newline conversion or Unicode normalisation occurs.
- The private stream starts at zero, so a stable file is hashed from its first byte to its current end.
- `fmShareDenyNone` allows other processes to retain or obtain compatible access while hashing.
- The file is opened and read synchronously on the executing Velox thread.

**Errors**

There is no sentinel return, retry, timeout or partial-success result.

**Usage notes**

Use this helper only where a partner or legacy store requires MD5 compatibility. For ordinary Velox change fingerprints, prefer a stronger current algorithm and persist the algorithm name, output encoding and casing with the stored value. If the file can change, arrange application-level quiescence or hash an immutable copy.

### Additional Technical Info

`LoadAndHashFile` reads the complete byte content of a file and returns its MD5 digest as 32 uppercase hexadecimal characters. It is suitable for compatibility workflows that already define MD5 as a file fingerprint. It must not be used to establish that an untrusted file is authentic or safe.

The path is fictional.

Velox creates a `TFileStream` with `fmOpenRead or fmShareDenyNone`. A newly opened stream starts at position zero. Indy uses its registered hashing interface when that interface and MD5 are available (the shipped application can bind this interface to OpenSSL); otherwise it uses its native MD5 implementation.

**Edge cases and quirks**

- MD5 has practical collision attacks. Two different inputs can be deliberately constructed with the same digest, so do not use this result as a signature, trust decision, malware check or authorisation control.
- The output is uppercase.
- Sharing does not provide a snapshot. If another process changes or replaces the file during the read, the result can represent bytes observed across that change rather than one stable version.
- A relative path, mapped drive or network location is resolved in the Velox service/application account and session, which may differ from an interactive user's environment.
- The helper follows the filesystem's normal path and link resolution. It performs no allow-list, size, extension or content validation.

**Side effects**

The function opens and reads the file. It does not intentionally write or delete it. The open handle can still interact with concurrent rename/delete rules imposed by the filesystem and other handles.

**Related entries**

- [`MD5HashStream`](MD5HashStream.md) exposes the same shipped Indy terminal for an existing stream and consumes it from its current position.
- [`MD5HashHex`](MD5HashHex.md) hashes UTF-8 text through `System.Hash` and uses lowercase output.
- [`HashString`](HashString.md) provides Velox's SHA-384 text fingerprint helper.

### Additional AI Info

When choosing a companion entry for `LoadAndHashFile`, consider [MD5HashStream](MD5HashStream.md) — hashes bytes from a stream's current position to its end with MD5 and returns uppercase hexadecimal text.

<small>Created 2026-07-15</small>
