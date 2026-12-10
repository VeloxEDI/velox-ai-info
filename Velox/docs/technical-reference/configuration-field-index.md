---
title: "Configuration-field index"
description: "Look up a Designer field by module, file format or Transport protocol and find its effect on processing."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [configuration field index, settings, fields, option groups]
---

Find the module or setting in the table, then open its guide. The technical reference on the module page explains what changes when you edit a property.

| Object/group | Configuration areas | Owning reference |
| --- | --- | --- |
| Environment | Connections.json profiles; Config/Log/Data roles; production/test paths/credentials | [Environment properties](../administer-velox/environments/properties-and-paths.md) |
| General Setup | System/runtime; database; email/SMTP; network/proxy; API/web; retry/cache/performance; logging/reporting | [General Setup](../administer-velox/general-setup/index.md) and [AI and Azure](../administer-velox/general-setup/ai-and-azure.md) |
| Common module | FID, folder, name/description, active/archive and inherited lifecycle | [Common module properties](../administer-velox/modules-and-folders/common-module-properties.md) |
| Folder | Parent/name/module mask/organisation | [Folders and naming](../administer-velox/modules-and-folders/folders-naming-and-organisation.md) |
| Common Connection | Identity, credential/environment ownership, lifecycle/testing | [Common Connection properties](../design-and-build/connections/common-connection-properties.md) |
| DB Connection | Method plus host/database/auth/provider/driver, data source, extra parameters, transactions and TLS | [Database Connections](../design-and-build/connections/database/index.md) |
| File Connection | Folder/path, filename/pattern, naming/counter and audit/error/issue/duplicate/temp/Transport lifecycle | [File Connections](../design-and-build/connections/file/index.md) |
| Common Definition | Connection, name/structure, fields, validation and relationship rules | [Common Definition properties](../design-and-build/data-definitions/common-definition-properties.md) |
| DB Definition | SQL/table/query/field/key/update rules | [Database Definitions](../design-and-build/data-definitions/database-definitions.md) |
| File Definition | Format-independent file/MIME/encoding/error rules and [record and field properties](../design-and-build/data-definitions/file/index.md#record-and-field-properties-in-design) | [File Definitions](../design-and-build/data-definitions/file/index.md) |
| Flow | Description/data/step links, execution type, concurrency/retry/status/logging/notification and trigger settings | [Flow properties and policy](../design-and-build/flows/flow-properties-and-execution-policy.md) |
| Flow data | Database/file item Definition, source/destination role and item-level settings | [Flow data](../design-and-build/flows/data/index.md) |
| Flow steps | Step type, selected module/Definition/Connection, script/SQL/output/route/command/Sub Action settings | [Flow steps](../design-and-build/flows/steps/index.md) |
| Schedule/file monitor/REST/links | Trigger timing, monitor Connection, endpoint/method/request/response, predecessor/successor | [Flow execution policy](../design-and-build/flows/flow-properties-and-execution-policy.md) and its trigger child pages |
| Map | Source/destination, mapping rows, formulas/scripts/events and runtime output | [Map properties and field mappings](../design-and-build/transformations-output/maps/sources-targets-and-mappings.md#technical-reference) |
| Report | Data source, ReportBuilder layout, output format/file/email/print and runtime | [Report layout properties](../design-and-build/transformations-output/reports/layout-output-and-delivery.md#technical-reference) and [Flow output properties](../design-and-build/flows/steps/report-step.md#technical-reference) |
| SQL Script | DB Connection and SQL workspace | [SQL Scripts](../design-and-build/transformations-output/sql-scripts.md) |
| Scriptlet/Variable Group | Includes/script body; variable name/type/value/encryption/environment/cache | [Scriptlet properties](../design-and-build/transformations-output/scriptlets.md#technical-reference) and [Variable Group properties](../design-and-build/transformations-output/variables.md#technical-reference) |
| AI Prompt | Scripting code, instructions, input, response schema, temperature and token limit. General Setup owns the primary and backup provider credentials. | [AI Prompt configuration](../design-and-build/transformations-output/ai-prompts.md) |
| Transport common | Direction, authentication, TLS, proxy, timeout, retry and logging | [Shared Transport settings](../design-and-build/transports/authentication-tls-proxy-timeout-and-retry.md) |
| Transport concrete | Protocol/direction-specific server/path/mailbox/queue/request/output fields | [Transport guide](../design-and-build/transports/index.md) |
| API module | Name/version/description, prod/test servers, groups/descriptions, terms/contact/licence/docs/actions/schema | [API module properties](../design-and-build/apis-and-openapi/api-module-properties.md) |
| REST Flow | Endpoint/method/groups/description/parameters/status codes/anonymous flag/request-response Definitions | [REST Flow configuration](../design-and-build/apis-and-openapi/rest-flows.md) |
| VxData portal | User/role/party assignments, settings, Flow mappings and reference-data families | [Portal administration](../vxdata-portal/administration.md) |

Some fields appear only after you select a protocol, format or authentication method. Check that selection first if a field is missing.

## Transport properties by protocol

| Protocol | Receive | Send |
| --- | --- | --- |
| Email | [IMAP input](../design-and-build/transports/email/imap-input.md#technical-reference) or [POP3 input](../design-and-build/transports/email/pop3-input.md#technical-reference) | [SMTP output](../design-and-build/transports/email/smtp-output.md#technical-reference) |
| FTP | [FTP input](../design-and-build/transports/file-network/ftp-input.md#technical-reference) | [FTP output](../design-and-build/transports/file-network/ftp-output.md#technical-reference) |
| SFTP | [SFTP input](../design-and-build/transports/file-network/sftp-input.md#technical-reference) | [SFTP output](../design-and-build/transports/file-network/sftp-output.md#technical-reference) |
| LAN | [LAN input](../design-and-build/transports/file-network/lan-input.md#technical-reference) | [LAN output](../design-and-build/transports/file-network/lan-output.md#technical-reference) |
| HTTP | [HTTP input](../design-and-build/transports/http/http-input.md#technical-reference) | [HTTP output](../design-and-build/transports/http/http-output.md#technical-reference) |
| IBM MQ | [IBM MQ input](../design-and-build/transports/message-queues/ibm-mq-input.md#technical-reference) | [IBM MQ output](../design-and-build/transports/message-queues/ibm-mq-output.md#technical-reference) |
| MSMQ | [MSMQ input](../design-and-build/transports/message-queues/msmq-input.md#technical-reference) | [MSMQ output](../design-and-build/transports/message-queues/msmq-output.md#technical-reference) |

## File format properties

[Flat text and CSV](../design-and-build/data-definitions/file/flat-text.md#technical-reference), [EDI](../design-and-build/data-definitions/file/edi.md#technical-reference), [Excel](../design-and-build/data-definitions/file/excel.md#technical-reference), [JSON](../design-and-build/data-definitions/file/json.md#technical-reference), [XML](../design-and-build/data-definitions/file/xml.md#technical-reference). For fields shared by these formats, see [record and field properties](../design-and-build/data-definitions/file/index.md#record-and-field-properties-in-design).
