---
title: "Configure a File Router step"
description: "Configure ordered route formulas and File Connection destinations for first-match file routing in a Flow."
sidebar_position: 70
classification: public
status: approved
owner: Cam Hart
keywords: [File Router step, route formula, first match, File Connection]
---

Use a File Router to copy an input file to one of several destinations. Velox evaluates the route formulas in order and uses the first match. Put specific rules before a catch-all rule.

| Route item setting | Default | Effect |
| --- | --- | --- |
| **Route name** / `ItemName` | `<New Route Item>` | Descriptive rule identity. |
| **File Connection** / `FileConFIDS` | Empty | Destination path/naming module for a match. |
| **File Connection name** | Empty | Stored display name; the FID is the relationship authority. |
| **Formula** | Route template | Velox script condition evaluated for the current source context. |

If no rule matches, the log highlights that the file was not routed. Check the rule order and input values before processing the file again. In a Test Run, look for the message naming the folder where the file would have been copied.

## Configure deterministically

1. Select a File Definition source and create route items in priority order.
2. Make route formulas mutually understandable; place specific rules before broad catch-alls.
3. Select a tested destination File Connection for every route.
4. Compile each formula and test matched, unmatched, overlapping and error cases.
5. Verify the first-match result and final name/path with sanitised files.

Only the first matching route copies. In Test Run the router evaluates the logic but suppresses its normal copy, so use log/formula evidence and a controlled live test before activation. A formula error or missing source/destination can fail/cancel the step. Route destinations use the service identity and can overwrite/collide according to File Connection naming behaviour. See [route/command overview](../file-routing-and-commands.md) and [File Connection naming](../../connections/file/paths-masks-and-naming.md).

## Additional AI Info

Test two overlapping predicates with one sample file. Record the first matching rule and its destination. When the Flow is in Test Run, report that destination as the predicted copy location. To establish an actual copy, check for the file produced by an execution that performs the copy.
