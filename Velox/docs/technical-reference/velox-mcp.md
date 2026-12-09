---
title: Use Velox MCP with an AI agent
description: Connect to a Velox instance, discover the tools it offers and choose the right source for a customer task.
sidebar_position: 85
classification: public
status: review-required
owner: Cam Hart
keywords: [Velox MCP, AI agent, tool discovery, stdio, configuration, Test, Production]
---

Velox MCP lets an AI client inspect an instance of Velox, work with its configuration and databases, and perform authorised operations. Start by identifying the instance, environment and installed tool set. Use the [tool catalogue](velox-mcp-tools.md) to select an operation and the [worked investigations](velox-mcp-workflows.md) to interpret its result.

## Connect to the intended instance

| Connection | What the administrator supplies | How to check it |
| --- | --- | --- |
| HTTP service | Open **Velox Manager → AI access** for the instance. Apply the listener settings and a generated access token. Set the bearer token in the client’s credential store. | Connect and list tools. Check the instance, address, certificate trust and token permissions if the expected tools are unavailable. |
| Local stdio | Use **Connect agent** in Manager to register the instance and save its token for your Windows account. For a manually configured client, launch `VeloxMCPService.exe` with separate `-stdio` and `-c=<connection-key>` arguments and supply its token in the `VELOX_MCP_TOKEN` process environment variable. | Reconnect and list tools. Both transports enforce the permissions of the supplied token on each call. |

Under **AI access → Connection**, the first token Manager creates has full access. Later tokens start with Read. Copy the credential when it is generated. The list shows only its last four characters and lets you edit any token’s permissions. Execute includes Read. Write Data and Write Config each include Execute and Read. Select both for both kinds of write access. Each DB Con also controls MCP access to its data and schema. Read defaults on, while data writes and schema changes default off.

1. Request the server's tool list (`tools/list`). Read the advertised name, description and input schema. Use the installed server's schema for exact arguments, allowed values and client approval support.
2. Call `get_version`, `get_environment` and `get_mcp_instructions` if advertised. Record the version, selected instance and environment privately. The last call provides the built-in instructions and any site instructions configured for this instance. Scope operational work to the user's request.
3. Select Test or Production explicitly. On tools that accept it, `test_mode: true` selects Test and `test_mode: false` selects Production. Several tools default to Production when omitted. Others require the Boolean. Discovery calls such as `get_environment` have their own schema.
4. If a documented tool is missing, check the server version, connection and actual list. If the service responds to a ping but product tools are unavailable, verify host licensing and service state. For an older installation, use the documented Designer workflow available on that build.

## Choose the source for the question

| User's question | Start here | Evidence to return |
| --- | --- | --- |
| “What can a Flow, Map or Connection do?” | [Module catalogue](module-type-catalogue.md) and [field index](configuration-field-index.md). For scripts, look up the exact declaration in the installed Code Library. | Supported type, setting, prerequisite and expected effect. |
| “How is our integration configured?” | Inspect the selected environment's Config Git location from `get_environment` when available. Use a separate, up-to-date analysis checkout for each environment. An explicit request for a live list/get tool can go directly to that tool. | Environment, module identity and where the evidence came from. Git reflects the last pushed export. Verify current revisions and missing details through live MCP. Keep analysis checkouts separate from the managed configuration mirror. |
| “Can you prepare a change?” | For a file deliverable, follow the configuration authoring standards and [import procedure](../promote-and-govern/import-and-validate.md). For an authorised live change, use the Test save/import workflow in the tool catalogue. | State whether you prepared a file, validated its contents, imported it, compiled its scripts or observed execution. Record each result separately. |
| “What happened to this order or file?” | Start with the selected environment's [logs and diagnostics](../operate-and-troubleshoot/diagnostics.md). Use the Transport log for delivery and database context for business records. | Distinguish Flow completion, queue state, delivery and the business record or acknowledgement the user wanted. |
| “Which database does Velox Data mean?” | `_Data` is the VxData business database. `_Config` holds Velox configuration. The Velox Data Folder is a filesystem location. An ordinary saved DB Connection can point to another system. | Identify the actual target and environment before choosing a file, configuration or SQL tool. |

Keep customer configuration exports, endpoint values, tokens, raw log attachments and business records within the customer's authorised context. A public example can show a field name and synthetic value. A real instance supplies its own identifiers, revisions, destinations and access rights.

## Keep knowledge with the configuration

The MCP server’s default instructions and the Config Git repository’s root `AGENTS.md` contain the same Velox knowledge rules. To add site-specific instructions, use **General Setup → Velox → Config GIT → Agents.md**. Saving General Setup regenerates the file with the built-in rules followed by your text. Clearing the field leaves the built-in rules in place. The file follows the environment’s Config Git mode. Each Velox instance release supplies its own rules through VeloxUpgrade. Deployment refreshes both local configuration mirrors. On update, Test receives the release rules during Test staging and Production receives them after approval. New rules take effect with the instance release even when the Manager version stays the same. VeloxUpgrade preserves customer instructions outside the marked Velox section. For instructions that must also survive a Designer export, keep them in the General Setup field. Share local changes through the configured Git workflow.

Use the `kb/` folder at the root of the selected environment's Config Git repository for customer terminology, business rules, configuration decisions and findings from earlier tasks. For example, ask your agent to update `kb/order-routing.md` with the reason for a routing exception you discussed. Provide the earlier conversation if the agent cannot access it. Update the existing topic page when possible. Include the environment, date and source, and distinguish what the user confirmed from what was observed in Test or Production.

Velox creates the folder when it prepares the configuration mirror folders. Git tracks files, so a fresh clone may first show `kb/` after someone commits a note. Keep credentials, personal details unrelated to the work and raw transcripts out of notes.

When the server advertises `read_config_note` and `save_config_note`, the agent can read and update the local mirror directly. It selects Test or Production explicitly and supplies the revision it read when saving an existing topic. Agents should record durable findings as part of the task. You can edit a topic yourself or tell the agent “remember this for the next routing change”.

Note saves follow that environment’s General Setup Git mode. **Automatic Commit** commits the changed note and queues a push when a remote is configured. **Manual Commit** makes the note available in Review Changes and Commit GIT. **None** and **Externally Managed** save the Markdown locally. A queued push can finish after the MCP call returns. If Git fails after the file is saved, use the returned revision for future edits and inspect the Git status before retrying.

When a finding also helps other customers, keep the local decision in the customer's KB and write a separate explanation using a synthetic example. For directly maintained areas of `VeloxEDI/velox-ai-info`, such as `instructions/` and `DBConKB/`, submit a pull request. Staff can use a repository branch and external customers can use a fork.

The public folders `CodeLibrary/`, `Velox/docs/` and `velox-uia/` mirror the owning repository. Only its documentation publisher may update them. For a correction, give Velox maintainers the page and proposed change so they can update the source.

For an important shared finding, the agent uses its authorised GitHub connection to search the relevant pages and open pull requests. If a matching PR exists, it adds a commit to a branch it may edit or comments with the finding and supporting evidence. Otherwise it opens a focused PR. Ask for the contribution link if you want to follow the review.
