---
title: "Helpers"
description: "Live helper objects for reusable text, structured data, files, hashing, HTTP, mail and API execution context."
sidebar_position: 4
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - tools
---

Use a helper when a script needs a list, a document or access to the current request. Velox manages these objects. Call their methods directly and let Velox free them.

| Task | Helper | What to remember |
| --- | --- | --- |
| Collect, sort or search strings | [List](Helpers/List.md) | Each Map event has its own list. Clear it when the next record needs a fresh list. |
| Work with lines of text | [Text](Helpers/Text.md) | Add a line at a time or set the complete text. The same script keeps the lines between executions. |
| Prepare a SQL statement | [Sql](Helpers/Sql.md) | Build the text, then pass it to the function that runs the query. |
| Read or build a JSON object | [Json](Helpers/Json.md), [Json2](Helpers/Json2.md) | Use the second object when a script needs to keep both documents. |
| Collect JSON array entries | [JsonArray](Helpers/JsonArray.md), [JsonArray2](Helpers/JsonArray2.md) | Erase the array before building a fresh set of entries. |
| Pass additional values between action scripts | [ExtraData](Helpers/ExtraData.md) | Store named properties for the current action. |
| Build or read an XML document | [XML](Helpers/XML.md) | Start a fresh document or load one before working with its nodes. |
| Find or copy files | [Files](Helpers/Files.md) | Close the search when finished. |
| Compare a digest | [Hash](Helpers/Hash.md) | Use matching input and hash settings. |
| Call an HTTP endpoint | [Http](Helpers/Http.md) | Check the response before using its content. |
| Work with the current email or API call | [Email](Helpers/Email.md), [Request](Helpers/Request.md), [Response](Helpers/Response.md) | Check that the helper is available in this event. |

## Additional AI Info

For text lists, trace the individual script that owns List. For JSON, trace all action scripts that share the helper before clearing it. Select the helper only after deciding whether another event should see the accumulated values.

<small>Created 2026-07-19</small>
