---
title: "Keep the latest podcast episodes on your phone"
description: "From AudioSilo 2.8, the player can keep the newest 1, 3 or 5 episodes of each show you follow on your device. More episodes have chapters too."
kind: feature
published: 2026-12-27
verified: 2026-12-28
appliesTo: App 2.8.0, server 2.8.0, Bridge 0.8.0 (not released yet)
tags: [podcasts, downloads, offline, player, bridge]
covers:
  - app:podcasts
  - app:downloads
  - app:offline
  - app:settings
  - server:podcasts
  - server:chapters
  - server:bridge
  - bridge:podcasts
  - docs:/users/listening/podcasts
  - docs:/users/listening/offline-downloads
  - docs:/users/listening/settings
  - docs:/users/admin/podcasts
  - docs:/developers/frontend/offline
  - docs:/developers/bridge/podcasts
related:
  - download-podcast-episodes
  - podcasts
  - move-podcasts-with-opml
screenshots:
  - id: downloads
    image: ../../assets/stills/podcasts/downloads-automatic-dark.webp
    alt: "The Automatic downloads card: On Wi-Fi is chosen, and Keep the latest episodes is set to 3 and says the latest episodes are ready offline"
    caption: "The Automatic downloads card on the Downloads page, with Keep the latest episodes set to 3."
    address: "Web player"
  - id: settings
    image: ../../assets/stills/podcasts/settings-downloads-dark.webp
    alt: "Settings with Up next and downloads open: Keep the latest episodes is set to 3, between Download podcast episodes when you start them and Keep the next books ready"
    caption: "The same setting in Settings > Up next and downloads."
    address: "Web player"
draft: true
---

From AudioSilo 2.8, the player can keep the newest 1, 3 or 5 episodes of each show you follow on your device. They play with no connection to your server. The setting is off until you turn it on.

AudioSilo 2.8 also finds [chapters for more episodes](#chapters-for-more-episodes).

## What it needs

- **App 2.8.0** on a phone or tablet. The web player comes with server 2.8.0.
- **A podcast library**, which your admin sets up with a Bridge. See [Podcasts in AudioSilo](/blog/podcasts/).

## Turn it on

To keep the latest episodes on a device:

1. Open **Downloads** and find the **Automatic downloads** card.
2. Set the picker at the top to **On Wi-Fi** or **Always**. With **Never**, nothing downloads by itself.
3. Under **Keep the latest episodes**, choose **1**, **3** or **5**.

When the episodes are on your device, the line under the setting reads **The latest episodes are ready offline.** Each one is marked **Kept automatically** in the list of downloads.

<!-- screenshot:downloads -->

You can also change it in **Settings > Up next and downloads**.

<!-- screenshot:settings -->

Each device has its own setting, so turn it on for each one.

## What it downloads

- **Only episodes your server already has.** It never asks the server to fetch one. By default, the Bridge downloads only the newest three episodes of a show, so with **5** you may get fewer.
- **Only shows you follow**, and never trailers.
- **These episodes download last**, after the book you start, the downloads you asked for and your next books.
- **It leaves free space on the device**: at least 1 GB, or a tenth of your storage if that's more.

The app looks for new episodes when you open it or come back to it.

## What it removes

The setting removes an episode it downloaded when:

- enough newer ones are on the device, or sooner if there's no room for both
- you finish it
- you unfollow the show

It never removes:

- an episode you've started and not finished
- the episode in your player
- an episode you downloaded yourself

If you remove one of its episodes yourself, the setting leaves that episode alone until you restart the app or reload the web player.

Turning the setting off removes nothing.

## Chapters for more episodes

Some shows publish chapters without putting them in the audio file. Until now, AudioSilo read only the chapter markers in an MP3 file. From 2.8, the Bridge looks in three places and uses the first valid list:

1. The markers in the episode's MP3 file.
2. The chapter list in the show's feed.
3. The lines of the show notes that start with a time, such as "12:30 Listener questions".

A line under the episode's chapters says where they came from, such as **Chapters from the show notes**.

This needs server 2.8.0 and Bridge 0.8.0. The Bridge looks for chapters when it downloads an episode, so episodes already on your server stay as they are.

## Good to know

- **A finished episode still counts.** If you finish the newest of three, the setting doesn't fetch an older one in its place.
- **In the web player**, **Automatic downloads** starts at **Never**, and **On Wi-Fi** downloads on any connection. Choosing **On Wi-Fi** or **Always** also downloads each book you start. See [why the web player streams by default](/blog/web-player-streams-by-default/).
- **Over plain `http://`**, the web player can't keep downloads, so the setting doesn't appear.

## More

The User Guide has all the rules in [Keep the latest episodes](https://docs.audiosilo.app/users/listening/offline-downloads#keep-the-latest-episodes), and [Listen to podcasts](https://docs.audiosilo.app/users/listening/podcasts) covers following shows. To download one episode by hand, read [Download podcast episodes and listen offline](/blog/download-podcast-episodes/).
