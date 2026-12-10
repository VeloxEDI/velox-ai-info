---
title: Enumeration
description: "Enumeration members and compatibility constants for Velox scripting, covering datasets, files, transports, JSON, XML, mail and compiler state."
sidebar_position: 2
classification: public
status: approved
owner: Cam Hart
keywords: [velox, scripting, constants, enumeration, ordinal, set, dataset, transport]
---

## Available families

This group covers 207 enum members and three comparison constants. Open a member page to find its ordinal and an example of its use.

| Type or family | Members | Primary use |
|---|---:|---|
| `Boolean` | 2 | [`False`](Enumeration/False.md) and [`True`](Enumeration/True.md); intrinsic Boolean values, not numeric status codes. |
| `TComponentState` | 11 | `csLoading` through `csDesignInstance`; component streaming/design flags exposed as individual members of a set type. |
| [`TDataPacketFormat`](../Types/Enumerations/TDataPacketFormat.md) | 3 | `dfBinary`, `dfXML`, `dfXMLUTF8`; ClientDataSet packet serialization formats. |
| [`TDuplicates`](../Types/Enumerations/TDuplicates.md) | 3 | `dupIgnore`, `dupAccept`, `dupError`; string-list duplicate policy. |
| [`TFieldType`](../Types/Enumerations/TFieldType.md) | 53 | `ftUnknown` through `ftLargeUint` for dataset field metadata. |
| [`TIdHTTPProtocolVersion`](../Types/Enumerations/TIdHTTPProtocolVersion.md) | 2 | `pv1_0`, `pv1_1`; the HTTP versions exposed by this Indy import. |
| [`TIdMessageEncoding`](../Types/Enumerations/TIdMessageEncoding.md) | 3 | `meDefault`, `meMIME`, `mePlainText`; message encoding policy. |
| [`TIdMessageFlags`](../Types/Enumerations/TIdMessageFlags.md) | 6 | `mfAnswered`, `mfFlagged`, `mfDeleted`, `mfDraft`, `mfSeen`, `mfRecent`; flags combined in a message-flags set. |
| [`TIdMessagePartType`](../Types/Enumerations/TIdMessagePartType.md) | 2 | `mptText`, `mptAttachment`; mail body-part role. |
| [`TIdMessagePriority`](../Types/Enumerations/TIdMessagePriority.md) | 5 | `mpHighest` through `mpLowest`; mail priority hint. |
| [`TIFException`](../Types/Enumerations/TIFException.md) | 25 | `ErNoError` plus compiler/runtime error categories; diagnostic identities, not exception instances. |
| [`TJSONValueType`](../Types/Enumerations/TJSONValueType.md) | 6 | `jsString`, `jsNumber`, `jsBoolean`, `jsArray`, `jsObject`, `jsNull`; JSON node kinds. |
| [`TLocateOption`](../Types/Enumerations/TLocateOption.md) | 2 | `loCaseInsensitive`, `loPartialKey`; flags combined in a locate-option set. |
| `TValueRelationship` compatibility | 3 | [`LessThan`](Enumeration/LessThan.md), [`Same`](Enumeration/Same.md), [`MoreThan`](Enumeration/MoreThan.md); signed comparison results `-1`, `0`, `1`. |
| `TOperation` | 2 | `opInsert`, `opRemove`; collection-notification operation. |
| `TAlignment` | 3 | `taLeftJustify`, `taRightJustify`, `taCenter`; horizontal alignment. |
| [`TsdElementType`](../Types/Enumerations/TsdElementType.md) | 18 | `xeElement`, `xeAttribute` and XML lexical/node categories used by the SimpleXML surface. |
| [`TvxAuthType`](../Types/Enumerations/TvxAuthType.md) | 9 | `fatNone` through [`fatNTLM`](Enumeration/fatNTLM.md). Choose `fatWindows` for Windows authentication. |
| [`TvxFileEventType`](../Types/Enumerations/TvxFileEventType.md) | 10 | `fetNone` through `fetDelete` for file events. |
| [`TvxFileType`](../Types/Enumerations/TvxFileType.md) | 6 | `fftFlatFile` through `fftExcel`; Velox file-definition kind. |
| [`TvxGrantType`](../Types/Enumerations/TvxGrantType.md) | 4 | `gtAuto`, `gtAuthCode`, `gtClientCredentials`, `gtPassword`; OAuth grant selection. |
| [`TvxHTTPMethod`](../Types/Enumerations/TvxHTTPMethod.md) | 10 | `hmAny`, standard verbs and `hmCustom`; configured HTTP method. |
| [`TvxLogStatusType`](../Types/Enumerations/TvxLogStatusType.md) | 9 | `flsNotSet` through `flsHighlight`; in-memory/log status ordinal, which is not every database lifecycle domain. |
| [`TvxSSLClientType`](../Types/Enumerations/TvxSSLClientType.md) | 9 | `fstAuto`, legacy SSL/TLS names and alias spellings; transport-library compatibility layer. |
| [`TvxTLSType`](../Types/Enumerations/TvxTLSType.md) | 4 | `fttNoTLSSupport` through `fttUseExplicitTLS`; mail TLS connection mode. |

## Enum members, ordinals and sets

An enum member has meaning only in its declaring domain. Velox Scripting ultimately evaluates most of these values as ordinals, so unrelated members with the same number can compare equal or be accepted by a weakly typed call while expressing the wrong intent. Prefer the public member name over a literal integer and verify the receiving property or parameter's enum type.

Types such as `TComponentState`, `TLocateOptions` and `TIdMessageFlagsSet` are **sets** of enum members. A member is not the complete set: use set syntax such as `[loCaseInsensitive, loPartialKey]` where the imported signature expects a set. Do not add ordinals arithmetically. Duplicate aliases may map to the same bit and do not create an additional state.

Enum ordinals are implementation contracts, not durable external interchange formats unless the detailed child page explicitly traces a matching database/API contract. Persisting a raw ordinal makes upgrades and cross-domain mistakes difficult to detect.

## Important compatibility boundaries

- [`TvxSSLClientType`](../Types/Enumerations/TvxSSLClientType.md) lists each TLS setting with its own ordinal and the protocol it selects. A configured TLS label does not guarantee that the installed protocol stack or remote peer permits it.
- `flsOK` has display wording `Successful`, while the general VxData status family uses code `Success`. Other lifecycle status families reuse ordinals differently.
- `TFieldType` describes stored/provider metadata. Field classes, provider support, size, precision and conversion rules still determine what can be read or written.
- `TIFException` identifies Velox Scripting failures. Some names preserve upstream capitalization (`Er...`) and all should be copied exactly as displayed.
- Boolean `True` and `False` must not be substituted for same-valued business constants such as `Status_Success` or `Status_NotSet`.
- XML, HTTP and mail members expose the versions/types compiled into Velox; they are not a complete catalogue of newer standards.

Effects, validation and errors occur when a consumer uses it—for example, opening a transport, locating a dataset record or serializing a packet. Each child page documents that terminal path and its quirks.

## Additional AI Info

Start at the consuming field, method or property and follow its declared enumeration. For example, a dataset Locate takes a set of locate options. An unrelated enumeration member can have the same ordinal.
