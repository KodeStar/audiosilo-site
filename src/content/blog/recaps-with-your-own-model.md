---
title: "Characters and recaps from your own model, with Ollama or any OpenAI-compatible service"
description: "The Bridge's next release can write characters, recaps and descriptions with any OpenAI-compatible service, including a model on your network, in a container with no sign-ins."
kind: feature
published: 2026-12-04
verified: 2026-12-04
appliesTo: The Bridge's next release, with server 2.7.0 (not released yet)
tags: [bridge, recaps, characters, self-hosting]
covers:
  - server:bridge
  - server:contributions
  - bridge:sidecars
  - bridge:install
  - app:recaps
  - app:companion
  - docs:/users/getting-started/running-a-bridge
  - docs:/users/getting-started/bridge-accounts
  - docs:/developers/bridge/agent-container
related:
  - bridge-recaps-and-contributions
  - asr-worker-one-command
  - read-along
draft: true
---

The Bridge's next release can write a book's characters, recaps and description with any OpenAI-compatible service. That can be the OpenAI API, a router, or a model on your own network in Ollama or LM Studio. Until now, the Bridge's agent needed a Claude or ChatGPT subscription, or an Anthropic or OpenAI API key.

These runs go to a container of their own that holds no sign-ins.

## What the service needs

- The service offers the **Responses API**.
- Its model can **call tools**.
- Its model takes a **long context**, 32k tokens or more.

Web search is off for these runs, because it is a tool OpenAI hosts. A local server such as Ollama needs no API key.

## Set it up

To set it up, you add one container to the Bridge's compose file and point the Bridge at your service.

1. Add the `agent-endpoint` service, its network and its staging volume to your compose file. The full block is in [Use an OpenAI-compatible endpoint](https://docs.audiosilo.app/users/getting-started/running-a-bridge#use-an-openai-compatible-endpoint).
2. Start it:

   ```sh
   docker compose --profile endpoint up -d
   ```

3. On the Bridge's **Settings** tab, in the **Agent** card, set **The agent runs** to **An OpenAI-compatible endpoint**.
4. Enter the **Endpoint address**, up to `/v1`, such as `http://192.168.1.20:11434/v1`, and the **Model**. Press **Save agent settings**.
5. If the service needs a key, enter it as the **Endpoint API key** and save it.
6. Press **Test connection**, then run `docker compose restart bridge`.

Within about 15 seconds, the Bridge's **Status** tab says the agent is **Ready**. Generate a book's characters and recaps from its page in the console, as before.

## Why a separate container

Whatever answers at the endpoint address decides what the agent's commands do. So endpoint runs never go to the agent container that holds your subscription sign-ins. They go to `agent-endpoint`, which runs with no credentials, a read-only file system and no extra privileges.

- Don't add volumes or credentials to `agent-endpoint`. The Bridge refuses its runs while it can reach a sign-in, and the **Status** tab says why.
- The Bridge keeps the API key encrypted, for the address you entered it for. Changing the address deletes the saved key, so enter the key again for the new address.
- **Test connection** sends the key only to that saved address.

## Good to know

- An endpoint has no default model, so the Bridge needs one from you. One **Model** covers every stage of a run, and a stage can have its own (see the [Bridge configuration](https://docs.audiosilo.app/developers/bridge/configuration)).
- A change of address or model applies at once. A change of which tool the agent runs applies at the next start of the Bridge.

## More

The setup is in [Use an OpenAI-compatible endpoint](https://docs.audiosilo.app/users/getting-started/running-a-bridge#use-an-openai-compatible-endpoint), the key in [Sign the Bridge in to your accounts](https://docs.audiosilo.app/users/getting-started/bridge-accounts), and how the container is kept apart in [The agent container](https://docs.audiosilo.app/developers/bridge/agent-container#an-openai-compatible-endpoint).
