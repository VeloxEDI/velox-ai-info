---
title: "What Velox does"
description: "Understand the Velox integration platform and its main user-facing components"
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords:
  - "velox"
  - "platform"
  - "components"
---

Velox moves data between systems on Windows. A Flow can read an order, convert its fields to a partner’s format and queue the result for delivery. The execution log shows what happened during the run.

Use Velox to design integrations that acquire data, validate or transform it, produce output, call approved external processes, and exchange data with other systems. Administrators and operators can then run those integrations interactively or through background services.

<span id="product-boundaries"></span>

## Main components

### Velox Manager

For releases supplied with VeloxSetup, use Manager to activate a host licence, deploy an instance and maintain its databases and services. [Install Velox](../install-and-upgrade/install/install-velox.md)

### Velox Designer

Velox Designer is the Windows application used to create and maintain integration configuration. Its module tree provides access to reusable Connections, Definitions, Maps, Reports, Transports, scripts and Flows. Designer also provides tools for running Flows, reviewing logs and controlling Velox services.

### Velox Service

Velox Service runs background integration work. Depending on the saved configuration, it can start Flows on a schedule, monitor folders, receive inbound Transport work and process queued outbound Transport work.

Starting or stopping the Windows service controls the service process. Enabling or disabling Velox processing is a separate operational control. Treat these as different actions when planning maintenance.

### Velox API Service

Velox API Service hosts REST-enabled Flows. API publication requires both Flow configuration and an approved deployment boundary for network security, authentication and transport-layer security. Do not expose the service directly until that deployment has been reviewed and tested.

### Velox MCP Service

Model Context Protocol (MCP) lets a configured AI client use Velox tools. Clients listed in Manager connect to the instance’s HTTP or HTTPS service. Other clients can use stdio as a manual fallback. [Verify the client connection](../install-and-upgrade/install/verify-installation.md)

### VxData

VxData, also called the Velox Data Platform, is a separate database for standardised business transaction data. It is not the Velox configuration database. An integration may use VxData as one of its data sources or destinations.

The optional VxData portal provides browser-based workflows over VxData in deployments where it has been configured. It complements Designer; it does not replace the integration-design and administration functions in Designer.

## How an integration fits together

Most Velox integrations combine several reusable modules:

1. A **Connection** describes how Velox reaches a database or set of files.
2. A **Definition** gives that data a structure that Velox can read or write.
3. A **Flow** coordinates data and runs ordered **Flow steps**.
4. A Flow step may use a Map, Report, script, command or Transport.
5. A trigger starts the Flow manually, on a schedule, from a monitored file, through a REST request or from another Flow.
6. Logs record the execution result and, where configured, supporting detail.

Configuration can be maintained in separate test and production contexts. The selected context determines which configuration and associated database references Designer uses, so always confirm the current context before editing or running a Flow.

## Check the result of a run

Open the Flow log to see which steps ran. If a step queued a file for delivery, open the Transport log to check the send. Ask the receiver for its result when you need to confirm that it processed the file.

## Related concepts

- [Core Velox concepts](core-concepts.md)
- [Connection concepts](../design-and-build/connections/connection-concepts.md)
- [Data Definition concepts](../design-and-build/data-definitions/definition-concepts.md)
- [Flow concepts](../design-and-build/flows/flow-concepts.md)
- [Transport concepts](../design-and-build/transports/transport-concepts.md)
