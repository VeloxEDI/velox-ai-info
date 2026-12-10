---
title: "Design and build integrations"
description: "Design complete Velox integrations from reusable Connections and Definitions through Flows, Transports, APIs and scripts."
sidebar_position: 10
classification: public
status: approved
owner: Cam Hart
keywords: [integration design, Velox Flow, Connections, Definitions]
---

Start with the data your integration must read and the result it must produce. Choose the modules below, then connect them in a Flow.

1. Choose and validate [Connections](connections/index.md) for each database or file location.
2. Define the structure with [Data Definitions](data-definitions/index.md).
3. Configure Flow data, ordered steps, trigger and completion policy in the [Flow guide](flows/index.md).
4. Add Maps, Reports, SQL, Variables or Scriptlets through the [transformations and reusable logic guide](transformations-output/index.md).
5. Exchange data through the [Transport guide](transports/index.md), or expose a REST Flow through [APIs and OpenAPI](apis-and-openapi/index.md).
6. Run one sample in Test. Open the Flow Log, then find the output file or database row. If the Flow queued a delivery, follow its Transport record to the receiver.

For the steps to connect a database or file source to its Definition, start with [Connect and define data](data-overview.md).
