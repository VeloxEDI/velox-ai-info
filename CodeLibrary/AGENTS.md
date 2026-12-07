# Velox Code Library rules

This folder is the authoritative generated Velox scripting reference.

Owner: Cam Hart.

Publication classification: `public`. The Velox Docusaurus site reads this folder directly and publishes it beneath `/code-library/`; do not generate internal, restricted, customer-specific or secret material here.

- Only modify existing generated reference pages unless explicitly instructed otherwise.
- Do not create, rename, move or delete reference pages or change generated hierarchy/index structures.
- Verify syntax, parameters, types, return values, errors and examples against current implementation in `velox`.
- Preserve generator-compatible Markdown and identifiers; apply the governed item headings below, and add explanation, safe examples, remarks and related links in place.
- Use [List](Variables/Helpers/List.md), [SaveStringToFile](Functions/File/SaveStringToFile.md) and [TaxAmount](Functions/Accounting/TaxAmount.md) as the models. Put runnable examples inside `ScriptEvent` and explain the setup and expected result in code comments. Keep actual event signatures in guides that teach those events.
- Every generated item page must place its exact scripting declaration in an unlabelled `Delphi` code fence immediately after front matter and before `### Example`. Do not add a Declaration heading or repeat the declaration later in the page.
- The item body order is `### Example`, `### Usage`, `### Additional Technical Info`, then `### Additional AI Info`. Explain when to use the entry, what the script author sees and which related functions help with prerequisites or follow-up actions. Apply this rule to Additional Technical Info too. Keep implementation traces, version history and reviewer checks in the internal review record. Do not retain `### Description` after migrating a page.
- Write Usage only in terms of the behaviour a script user sees. Include the call contract, parameter meanings, return/result, required state or follow-up, format/option rules and material user-visible cautions. Do not explain Usage with inheritance or implementation vocabulary such as descendant, ancestor, concrete, native, Delphi, PascalScript, wrapper, adapter, registration or internal call paths; say Velox where a product name is needed.
- Give every reader-facing page, including group pages, guides and Designer Help fragments, one final **Additional AI Info** section. For an item use `### Additional AI Info` after Additional Technical Info and before the Created marker. For a guide or group match its section level. Give a concrete decision an agent needs when selecting, calling or checking this entry, such as the event owner, receiver, typed output, related call or evidence of a completed write. Use the page’s actual identifiers.
- Never add secrets, customer data or unsupported behaviour.
- Report any improvement that belongs in the generator rather than applying a fragile manual workaround.
- Run `npm.cmd run validate:codelibrary` from the repository root after any Code Library change. Use `npm.cmd run validate:codelibrary:strict` when correcting generator/index drift.

Repository framework rules still apply where compatible; this preservation rule takes precedence for generated content.
