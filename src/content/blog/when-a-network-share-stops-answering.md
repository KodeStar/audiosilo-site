---
title: "When a network share stops answering, AudioSilo carries on"
description: "In AudioSilo 2.7, a slow or hung NFS, SMB or rclone share no longer holds up scans, playback or shutdown. A scan keeps what it read, and an upgrade says the server is starting."
kind: feature
published: 2026-12-04
verified: 2026-12-04
appliesTo: Server 2.7.0 and the 2.7.0 apps (not released yet)
tags: [nas, scanner, docker, self-hosting, upgrades]
covers:
  - server:scanner
  - server:libraries
  - server:health
  - server:install
  - server:migrations
  - server:ffprobe
  - app:playback
  - docs:/users/troubleshooting
  - docs:/users/admin/health
  - docs:/users/admin/libraries
  - docs:/users/getting-started/quickstart-docker
related:
  - nas-and-sign-in-proxy
  - audiobooks-on-unraid
  - back-up-before-upgrading
draft: true
---

In AudioSilo 2.7, a network share that stops answering no longer holds up the rest of the server. Scans, streams, covers and shutdown carry on around it. A scan keeps everything it could read, and the books on the share stay in your library.

This covers books on NFS, SMB, rclone mounts and Unraid user shares, the places a NAS user keeps a big library.

## A scan skips the part it can't read

When a folder or a file doesn't answer during a scan, the scan skips that folder and keeps its books as they were. It reads the rest of the library, then reads again only the part that failed.

You see it in **Health > Jobs**. The scan says "Part of the folder couldn't be read, so nothing was removed", and its **Log** names each folder it skipped and why.

To fix it:

1. Check that the share is mounted and the NAS is awake.
2. Scan the library again.

Libraries on other drives or shares keep scanning while one share is stuck. **Stop** on a running scan now ends it within about 2 seconds.

## A share that stopped is not a folder that is gone

The server now tells a share that stopped answering apart from a folder it is refused for good, such as one it has no permission to read.

| What happened | What you see | Your books |
|---|---|---|
| A folder in the library didn't answer during a scan | The scan's log names the folder | Kept as they were |
| The whole library folder is unavailable | The library card says **Folder unavailable**, with **Retry** | Kept, with everyone's progress |
| A book's files didn't answer when read again | The book is listed under **Files that couldn't be read** in Health | Kept as it was |

A book you deleted stays listed until every folder reads again, so the books on a share that is down are not removed.

## Playback gives up with a message

When the share holding a book stops answering, the player says so:

- A book that is starting to play gives up after about 45 seconds with "Couldn't start this book".
- A book that was already playing stops with "Playback stopped. Your place is saved".
- **Read the files again** on a book's page gives up after about 10 seconds and keeps the book as it was.

Once the share answers again, play the book or read it again.

## Upgrades say the server is starting

A big upgrade can spend a while updating the database before the server is ready. In 2.7, the server answers during that time instead of refusing connections. A browser shows **AudioSilo is starting** and reloads by itself when the server is ready. A player that is already open says the server isn't answering, then refreshes its lists by itself when the server is ready.

## Docker: a health check and a safer start

- **Health check.** The Docker image checks every 30 seconds that the server answers. `docker ps` shows the container as `healthy` or `unhealthy`. Docker doesn't restart an unhealthy container by itself. To do that, pair it with an autoheal container (see [Install with Docker](https://docs.audiosilo.app/users/getting-started/quickstart-docker)).
- **The data folder at start.** The container gives the data folder to your `PUID` and `PGID` without following links or crossing into other mounts. If the folder stops answering for 30 seconds, it logs a warning and starts the server anyway.
- **Data on a share.** When the data folder is on a network share, the container logs a notice at startup. Your books can stay on a share, but keep the data folder on a local disk. The database needs file locking a share may not give.

## Good to know

- The scanner now runs without ffprobe. AudioSilo reads most files itself, and ffprobe only fills in the few it can't.
- Variable-bitrate MP3s now get their real length instead of an estimate.
- Search finds Chinese, Japanese and Korean titles.

## More

The User Guide covers this in [A scan says part of the folder couldn't be read](https://docs.audiosilo.app/users/troubleshooting#a-scan-says-part-of-the-folder-couldnt-be-read) and [When a library folder goes missing](https://docs.audiosilo.app/users/admin/libraries#when-a-library-folder-goes-missing).
