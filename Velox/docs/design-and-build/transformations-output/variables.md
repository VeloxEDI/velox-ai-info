---
title: "Configure Variable Groups"
description: "Create typed shared variables, group codes and encrypted values with cache and dependency controls."
sidebar_position: 50
classification: public
status: approved
owner: Cam Hart
keywords: [Variable Group, variable code, ParamType, encrypted variable, cache]
---

Create a Variable Group when several scripts or tag fields need the same setting. For example, store a partner’s Test and Production folder names in their respective environments, then use the same variable code in the Flow.

1. In Test, name the group and add a row under **Variables**.
2. Enter a unique **Variable Code**, choose its **Type** and enter its **Value**. Use **Description** to tell the next editor what the value controls.
3. Copy the displayed **Scripting Code** or **Tag Code** and substitute the variable code from your row. Save the group and run a caller in Test.
4. Check the value separately in Production before using the same caller there.

<span id="properties"></span>

## Technical reference

| Property | Effect |
| --- | --- |
| Variable Group | Names the group. Designer uses the name without spaces to build its scripting and tag references. Check callers after changing it. |
| Scripting Code | Shows how to read a variable from Object Pascal. Replace the example variable name with the code from your row. |
| Tag Code | Shows the tag pattern to use in settings that accept Velox tags. |
| Variable Code | Identifies one value in the group. It must be a valid identifier and unique in that group. |
| Type | Sets how Designer accepts the value and how scripts read it. Choose String, Password, Integer, Decimal, DateTime, Date, Time or Boolean. Changing a text value to Password clears its old value. Enter the password again before saving. |
| Value | Sets the value returned for this variable in the selected environment. |
| Description | Describes the variable for the next editor. |
| Folder / Notes | Choose where the group appears in Designer and record instructions for maintaining it. |

Use a new run to verify a changed value. A run already in progress may have read the previous value. See [Use variables and Scriptlets](../scripting-code-library/variables-and-scriptlets.md).
