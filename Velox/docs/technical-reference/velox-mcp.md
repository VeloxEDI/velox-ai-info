---
title: Use Velox MCP with an AI agent
description: Connect to a Velox instance, discover the tools it offers and choose the right source for a customer task.
sidebar_position: 85
classification: public
status: review-required
owner: Cam Hart
keywords: [Velox MCP, AI agent, tool discovery, stdio, configuration, Test, Production]
---

Use Velox MCP to inspect an instance and perform the operations available to your account. Select the instance and environment first. See the [tool catalogue](velox-mcp-tools.md) to choose a tool and the [worked examples](velox-mcp-workflows.md) to follow a task.

## Connect to the intended instance

| Connection | What the administrator supplies | How to check it |
| --- | --- | --- |
| Codex | Choose **Connect AI Client → Codex** as the Windows user who set up the instance. Use a local Codex version with [HTTP header helper support](https://learn.chatgpt.com/docs/extend/mcp). Manager saves the first token in Windows Credential Manager. | Ensure Codex trusts the service certificate. Reload Codex and list tools. Keep Manager installed at the same path. It supplies the header on demand and can stay closed. |
| Claude Desktop (both editions) | Choose **Open Claude connectors**. In **Customize → Connectors**, add the trusted HTTPS address for your service, including `/mcp`. Select **API key → Authorization: Bearer** and enter an approved token without the prefix. | [Claude connects from Anthropic’s cloud](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp). A local or private address will not work. Check who can use the shared credential before enabling it. |
| ChatGPT Web | After installation, choose **Connect AI Client → ChatGPT Web**. Use a dedicated OpenAI Secure MCP Tunnel for this instance. | Check tunnel readiness, then confirm the instance and tools in ChatGPT. |
| Unlisted clients | Prefer the service URL and bearer authentication. If the client requires stdio, launch `VeloxMCPService.exe` manually with separate `-stdio` and `-c=<connection-key>` arguments and supply the token in its `VELOX_MCP_TOKEN` process environment variable. | List tools. Stop this separate worker before maintenance. |

All clients listed in Manager use the installed HTTP or HTTPS service. Manager does not open firewall ports for Claude. After rotating a token, apply the change and reconnect any clients that used it.

Manager enables MCP when the MCP service is selected for installation. In **MCP Service → Connection**, **Bind IP** defaults to `127.0.0.1` for local clients. Enter a local adapter’s IP to listen on that address. Clearing the field selects **All interfaces**, including IPv6 where available. Check that network access is appropriate before applying this change. In full setup, add a token or choose **Continue** to create one when prompted. Enter **Token name** and choose **Copy** while the new token is visible. Cancelling token creation keeps setup open. Manager uses the first token for readiness checks, Codex registration and the ChatGPT tunnel. Quick Install creates the first token with full access. In full setup all four permissions start selected for the first token. To give your AI client read-only access, clear **Execute**. Both write permissions clear automatically. Leave **Read** selected so Manager can still check the installation. Later tokens start with Read. The list shows the last four characters and permissions.

**Allowed browser origins** controls which websites can make browser requests. This setting is independent of **Bind IP**. Local HTTP and HTTPS origins using `localhost`, `127.0.0.1` or `[::1]` are allowed on any port. The local rule still applies if you remove the default entries. Add other trusted origins separated by commas. **Allow all** sets `*` for all origins except the literal `null` origin. Browser clients still need a valid token. Choose **Defaults** to restore the list.

Each DB Con separately permits reads, inserts and updates, deletes and schema changes. Only reads are enabled by default. Under **MCP Service → Advanced**, all three SQL approval prompts start enabled. Clearing a prompt leaves the token and database permissions in force.

1. Request the server's tool list (`tools/list`). Read the advertised name, description and input schema. Use the installed server's schema for exact arguments, allowed values and client approval support.
2. Call `get_version`, `get_environment` and `get_mcp_instructions` if advertised. Record the version, selected instance and environment privately. The last call provides the built-in instructions and any site instructions configured for this instance. Scope operational work to the user's request.
3. Select Test or Production explicitly. On tools that accept it, `test_mode: true` selects Test and `test_mode: false` selects Production. Several tools default to Production when omitted. Others require the Boolean. Discovery calls such as `get_environment` have their own schema.
4. If a documented tool is missing, check the server version, connection and actual list. If the service responds to a ping but product tools are unavailable, verify host licensing and service state. For an older installation, use the documented Designer workflow available on that build.

### Connect ChatGPT Web

Use this option if your ChatGPT workspace permits custom MCP plugins. You need permission to use the tunnel in OpenAI Platform. Everyone allowed to call this tunnel shares the first Velox token's permissions. Quick Install grants full access by default. Review those permissions on **MCP Service** and restrict access to the workspace plugin and tunnel before connecting. Tool results can include business data.

1. Open Manager as administrator. Edit the installed instance and select **Connect AI Client → ChatGPT Web**.
2. Download and extract the [official OpenAI Windows client](https://github.com/openai/tunnel-client/releases/latest) into an administrator-controlled folder under Program Files. Browse to `tunnel-client.exe` and choose **Check AI client**.
3. Create a [dedicated tunnel](https://platform.openai.com/settings/organization/tunnels) linked to the intended ChatGPT workspace. Enter its ID and a [runtime API key](https://platform.openai.com/settings/organization/api-keys) with permission to use the tunnel. Keep the local MCP listener on its existing bind IP.
4. Choose **Enable tunnel**. Check the displayed permissions and confirm. Wait a few seconds and choose **Check AI client** again to verify readiness.
5. In [ChatGPT Plugins](https://chatgpt.com/plugins), choose **+ → Add custom MCP server → Tunnel**, then select the same ID. Choose **No authentication** for the plugin. The tunnel client supplies the bearer token to the running MCP Service over HTTP or HTTPS. Review the tools, create and install the plugin, then check the instance with a read-only request.

You can close Manager. MCP Service runs the tunnel and starts it again when Windows restarts. If the check fails, confirm MCP Service is running, review Windows Event Viewer and check [workspace associations and permissions](https://developers.openai.com/api/docs/guides/secure-mcp-tunnels).

Leave the tunnel enabled during upgrades and repairs. Manager stops MCP Service and its tunnel during downtime. When the service restarts, it starts the tunnel with the saved settings. Close any separately launched stdio workers before upgrading. After the upgrade, choose **Check AI client** to confirm tunnel readiness.

To remove the saved credentials or change the client executable, runtime key or first token permissions, choose **Disable tunnel**. Enable it again with the new details when ready. Disabling the tunnel interrupts active tunnel requests and leaves the OpenAI tunnel and plugin configured.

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

In **Velox Manager → Databases**, open the relevant **Config** database. On the **Config Git** tab, select **Automatic** to show **Agent instructions**, enter the site-specific guidance, then save the database. Selecting **None** hides the editor and preserves saved instructions. Each database key has its own root AGENTS.md file. Instances sharing the key see the same text. Clearing the field removes the editable site instructions and keeps the built-in Velox rules. A changed file follows the commit mode selected on the same tab. VeloxUpgrade refreshes the built-in rules when the instance release changes and preserves site instructions.

Instances on the same computer that use the same Config database key also share its local configuration notes. Use the `kb/` folder at the root of the selected database's Config Git repository for customer terminology, business rules, configuration decisions and findings from earlier tasks. For example, ask your agent to update `kb/order-routing.md` with the reason for a routing exception you discussed. Provide the earlier conversation if the agent cannot access it. Update the existing topic page when possible. Include the environment, date and source, and distinguish what the user confirmed from what was observed in Test or Production.

Velox creates the folder when it prepares the configuration mirror folders. Git tracks files, so a fresh clone may first show `kb/` after someone commits a note. Keep credentials, personal details unrelated to the work and raw transcripts out of notes.

When the server advertises `read_config_note` and `save_config_note`, the agent can read and update the local mirror directly. It selects Test or Production explicitly and supplies the revision it read when saving an existing topic. Save a note when it will change how someone handles the next task. For example, record the field used to identify a duplicate order and how you verified it. You can edit a topic yourself or tell the agent “remember this for the next routing change”.

Note saves use the repository path applied in Velox Manager for the selected instance and environment. **Automatic** commits the changed note and queues a push when a remote is configured. **None** saves the Markdown locally. A queued push can finish after the MCP call returns. If Git fails after the file is saved, use the returned revision for future edits and inspect the Git status before retrying.

When a finding also helps other customers, keep the local decision in the customer's KB and write a separate explanation using a synthetic example. For directly maintained areas of `VeloxEDI/velox-ai-info`, such as `instructions/` and `DBConKB/`, submit a pull request. Staff can use a repository branch and external customers can use a fork.

The public folders `CodeLibrary/`, `Velox/docs/` and `velox-uia/` mirror the owning repository. Only its documentation publisher may update them. For a correction, give Velox maintainers the page and proposed change so they can update the source.

For an important shared finding, the agent uses its authorised GitHub connection to search the relevant pages and open pull requests. If a matching PR exists, it adds a commit to a branch it may edit or comments with the finding and supporting evidence. Otherwise it opens a focused PR. Ask for the contribution link if you want to follow the review.
