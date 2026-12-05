# Velox AI Public Knowledge

This repository contains publicly accessible Velox documentation and scripting
reference material for use by AI tools and other automated consumers.

## Find the right reference

| To answer this question | Start here |
| --- | --- |
| What does Velox do and where do I start? | [Getting started](Velox/docs/getting-started/index.md), [module types](Velox/docs/technical-reference/module-type-catalogue.md) and [configuration fields](Velox/docs/technical-reference/configuration-field-index.md) |
| Which tool can I use on a connected instance? | [Connect to Velox MCP](Velox/docs/technical-reference/velox-mcp.md), [search the tool catalogue](Velox/docs/technical-reference/velox-mcp-tools.md) and [follow a worked investigation](Velox/docs/technical-reference/velox-mcp-workflows.md). The connected server advertises its installed tool schemas. |
| How do I prepare a CFG or script? | [Configuration authoring instructions](instructions/README.md), [CFG packaging](instructions/cfg-packaging.md), [scripting rules](instructions/scripts/AGENTS.md) and [Code Library](CodeLibrary/Intro.md). Use the [symbol index](CodeLibrary/_Index.json) for exact names and paths. |
| How do I navigate Designer? | [UI accessibility guide](velox-uia/index.md), [form lookup](velox-uia/forms.md) and [observed runtime differences](velox-uia/runtime-checks.md). Check the current database, environment and visible controls. |
| What do these database fields mean? | [Shared database catalogue](DBConKB/index.md), [Velox configuration](DBConKB/_Config/profile.md), [VxData business records](DBConKB/_Data/profile.md) or [MYOB Exo](DBConKB/myob-exo/profile.md). Read the selected DB Connection's live context for its own schema and local meanings. |
| Did a file, Flow or business transaction succeed? | [Diagnostics](Velox/docs/operate-and-troubleshoot/diagnostics.md), [status and event reference](Velox/docs/technical-reference/status-event-and-error-reference.md) and [delivery investigation](Velox/docs/technical-reference/velox-mcp-workflows.md#investigate-a-delivery-reported-missing). Inspect the relevant environment's evidence. |
| Which other Velox interface fits the task? | [Designer maintenance tools](Velox/docs/technical-reference/maintenance-tools.md), [installation and upgrade](Velox/docs/install-and-upgrade/index.md), [REST APIs and OpenAPI](Velox/docs/design-and-build/apis-and-openapi/index.md), [VxData portal](Velox/docs/vxdata-portal/index.md). |

For a question about a particular run, follow the [agent task guide](Velox/docs/technical-reference/agent-task-guide.md). It shows which evidence answers questions about Flow bindings, Report delivery, dataset creation and file formats.

Use public documentation for product behaviour. For a specific installation, use its installed version, tool list, current configuration and observed results. The public repository contains shared product knowledge. Keep customer-specific configuration, local business rules and credentials in the customer's authorised context.

For an inherited script member, search the member name and check the class hierarchy in the symbol index. The canonical entry can live under [common ancestor classes](CodeLibrary/Classes/Common) even when the script uses a visible descendant. Verify the declaration and the event's available variables before adapting its example.

## Where updates come from

Selected documentation folders (`CodeLibrary/`, `Velox/docs/` and `velox-uia/`)
are mirrors of the internal Velox knowledge base. Submit corrections to the
owning source. Its dedicated publisher syncs relevant pushes to source main
and supports manual dispatch. Public pull requests must leave all three mirrors intact.

Other areas are maintained directly in this repository, including `instructions/`,
`tools/`, workflows and `DBConKB/`. Shared database knowledge and its detection
rules are authored as Markdown under `DBConKB/`.
Staff submit pull requests from a branch. External contributors use a fork.
