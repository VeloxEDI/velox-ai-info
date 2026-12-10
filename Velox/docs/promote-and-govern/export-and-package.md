---
title: "Export and package configuration"
description: "Create a controlled Velox configuration package with a reviewed dependency scope."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [export, CFG, package, checksum, dependency scope]
---

Export the selected modules to a `.CFG` file. Review the included dependencies before sharing it. The file can contain connection settings and other sensitive values.

## Before export

- Confirm Designer is connected to the intended source context and the selected module is saved.
- Run the module successfully with representative fictional/test data.
- Review usage and dependencies, including shared modules and linked successors.
- Record product version, source context, module name/FID, scope, approver and intended target.

## Export and package

1. Select the module and choose **Export**.
2. Resolve any message that a referenced module is not configured or cannot load; do not distribute a partial package.
3. Save the `.CFG` to a protected staging folder using a release/change identifier.
4. Record file size, timestamp and a cryptographic checksum using the organisation's approved tool.
5. Store the package with its dependency/change manifest and test evidence. Restrict access and retention according to the most sensitive setting it contains.
6. Transfer using an approved integrity-protected channel. Do not email or paste raw template content into tickets or AI prompts.

If a package contains the wrong modules or settings, correct them at the source, test and export again. For an existing template, confirm its owner, intended use and compatibility before importing it.

Next, [import and validate](import-and-validate.md). For direct test/production context movement, use [promote configuration](promote-configuration.md).
