---
title: Configure AI providers and Azure Key Vault
description: Choose the AI provider and model for Velox scripts, configure a backup, and set up access to Azure Key Vault.
sidebar_position: 85
classification: public
status: review-required
owner: Cam Hart
keywords: [AI provider, model, backup, reasoning effort, Azure, Key Vault]
---

Use **General Setup → AI** to choose where scripts send AI requests. Use **Azure** when Velox needs to look up secrets in a Key Vault. These tabs use separate credentials.

## Set up an AI provider

1. Open General Setup in the intended environment. On **AI**, select the primary provider. Enter the model and its API key.
2. If requests may also go to another provider, select the backup provider and enter its model and key. The backup can receive the same input and attachments as the primary provider.
3. Select **Test Connection**. Read the separate result for each provider you configured. A successful primary test does not check the backup.
4. Save your changes. Use a [Test Flow with an AI Prompt](../../design-and-build/transformations-output/ai-prompts.md) to check the answer format and length your script needs.

## Technical reference

### AI

| Property | Effect |
| --- | --- |
| AI Provider | Chooses the service for the first request. Select **None** to leave the primary provider unconfigured. |
| Model | Names the model to request from the primary provider. The API key must have access to it. |
| API Key | Authorises requests to the primary provider. |
| Reasoning Effort | Requests a reasoning level from models that support it. The primary and backup use the same selection. |
| Default Max Tokens | Sets the default response token limit. A new AI Prompt takes its initial limit from this field. Edit **Max Tokens** on the prompt to change its own limit. |
| Backup AI Provider | Selects the alternate service that Velox can try when the primary request fails or returns no assistant text. Leave it unconfigured to use only the primary service. |
| Backup Model | Selects the model to request from the alternate provider. |
| Backup API Key | Authorises requests to the alternate provider. |

### Azure

| Property | Effect |
| --- | --- |
| Tenant | Identifies the Microsoft tenant that owns the application registration. Use the tenant ID or tenant name. |
| Client Id | Identifies the application that Velox uses to request access to Azure. |
| Client Secret | Authenticates that application. Replace the value here when the Azure credential changes. |
| Default Key Vault | Chooses the vault for a secret lookup that omits the vault name. The application needs permission to read the requested secret there. |
