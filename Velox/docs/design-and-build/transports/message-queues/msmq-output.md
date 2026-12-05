---
title: "Configure MSMQ output"
description: "Configure Microsoft Message Queuing output queue format, delivery, transaction and authentication settings."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [MSMQ output, Message Queuing, delivery type, transactional queue]
---

Velox reads the current file as text, uses its filename as the MSMQ message label and sends it to the selected queue. A consumer can use that label to correlate the received message with the Transport log.

| Setting | Default | Required decision |
| --- | --- | --- |
| Visibility / queue name | Private / empty | Select and verify the exact destination queue. |
| Delivery type | Express | Choose the required MSMQ delivery mode and confirm persistence expectations. |
| Use transaction | Cleared | When selected the send uses an MSMQ single-message transaction. Confirm that the destination queue supports it. The later consumer has its own processing outcome. |
| Direct format / type | Cleared / OS | Use only when the deployment requires direct format names. |
| Authenticate | Cleared | Requires compatible MSMQ/Windows security configuration. |

Test queue unavailable/full, permissions, transactional mismatch, duplicate send and consumer acknowledgement. Flow success registers outbound work; queue insertion and business consumption are later boundaries. An uncertain send result must be reconciled using message/business identifiers before retry.
