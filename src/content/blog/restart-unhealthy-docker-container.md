---
title: "How to restart an unhealthy Docker container automatically"
description: "Docker marks a container unhealthy but doesn't restart it. How health checks work, how to add one in Compose, and how autoheal restarts a container that fails its check."
kind: guide
published: 2026-12-04
verified: 2026-12-04
appliesTo: Server 2.7.0 (not released yet)
tags: [docker, self-hosting, upgrades]
covers:
  - server:install
  - server:migrations
  - server:tls
  - docs:/users/getting-started/quickstart-docker
related:
  - self-hosted-audiobook-server
  - back-up-before-upgrading
  - audiobooks-on-unraid
draft: true
---

**Docker doesn't restart an unhealthy container.** A health check only marks it `unhealthy`. A restart policy such as `restart: unless-stopped` acts only when the container stops, and an unhealthy container is still running. To restart it, run a small watcher such as **autoheal** next to it.

Docker Swarm and Kubernetes do replace a container that fails its check. This guide is for plain Docker and Docker Compose.

## How a health check works

A health check is a command Docker runs inside the container on a timer. Exit code 0 means healthy, anything else means a failure. The container's state moves between three values:

| State | Meaning |
|---|---|
| `starting` | Inside the start period, or no check has passed yet |
| `healthy` | The last check passed |
| `unhealthy` | The check failed several times in a row |

`docker ps` shows the state in the **STATUS** column, such as `Up 2 hours (healthy)`. To see the last few results with their output:

```sh
docker inspect --format '{{json .State.Health}}' <container>
```

## Add a health check in Compose

An image may come with a check of its own. If it doesn't, add one under the service:

```yaml
services:
  app:
    image: example/app:latest
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-fsS", "http://localhost:8080/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 2m
```

| Setting | What it does | Docker's default |
|---|---|---|
| `interval` | Time between checks | 30s |
| `timeout` | How long one check may take before it counts as failed | 30s |
| `retries` | Failures in a row before the container is `unhealthy` | 3 |
| `start_period` | Time after start when failures don't count | 0s |

Three things trip people up:

- **The command must exist in the image.** Many small images have no `curl` or `wget`. Use a tool the image has, or the app's own check command if it ships one.
- **A slow start needs a long `start_period`.** An upgrade that changes the database can take minutes. Without a long enough start period, the container goes `unhealthy` part way through.
- **Check the app, not what it depends on.** A check that fails when an outside service is down marks your app unhealthy for something a restart can't fix.

## Restart it with autoheal

[autoheal](https://github.com/willfarrell/docker-autoheal) is a small container that watches the others and restarts any that turn `unhealthy`. By default it watches only containers with the label `autoheal=true`.

```yaml
services:
  app:
    # ...the service above, plus:
    labels:
      autoheal: "true"

  autoheal:
    image: willfarrell/autoheal:latest
    restart: unless-stopped
    environment:
      AUTOHEAL_CONTAINER_LABEL: autoheal
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
```

Run `docker compose up -d`. From now on, when `app` turns `unhealthy`, autoheal restarts it.

autoheal needs the Docker socket to restart containers. Anything that can use the socket can control every container on the host, so only run images you trust with it.

## Other uses for a health check

- **Start order.** With `depends_on` and `condition: service_healthy`, Compose starts a service only once the one it depends on is healthy.
- **Monitoring.** Uptime tools and dashboards that read Docker's state can alert on `unhealthy`.

## The AudioSilo way

From version 2.7.0, the AudioSilo server image has a health check built in. You add nothing to the service.

- The check runs every 30 seconds, gives each check 10 seconds and marks the container `unhealthy` after 3 failures in a row.
- It needs no `curl`. The server program checks itself, on the port and HTTPS settings it is configured with.
- During an upgrade, the server answers **AudioSilo is starting** while it updates the database, and counts as healthy. A start that runs past 30 minutes counts as stuck and turns `unhealthy`.

To restart it when it turns `unhealthy`, add the `autoheal: "true"` label to the `audiosilo` service and the autoheal service above. After you change the port or HTTPS settings in the console, restart the container. Until then, the check looks for the server at the new address and fails.

The User Guide has the full Compose example in [Install with Docker](https://docs.audiosilo.app/users/getting-started/quickstart-docker).
