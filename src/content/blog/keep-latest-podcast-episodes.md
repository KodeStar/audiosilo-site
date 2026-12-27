---
title: "Keep the latest podcast episodes on your phone"
description: "From AudioSilo 2.8, the player can keep the newest 1, 3 or 5 episodes of each show you follow on your device. More episodes have chapters too."
kind: feature
published: 2026-12-27
verified: 2026-12-27
appliesTo: App 2.8.0, server 2.8.0, Bridge 0.8.0 (not released yet)
tags: [podcasts, downloads, offline, player, bridge]
covers:
  - app:podcasts
  - app:downloads
  - app:offline
  - app:settings
  - server:podcasts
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

From AudioSilo 2.8, the player can keep the newest episodes of each show you follow on your device. Choose 1, 3 or 5 per show, and they play with no connection to your server. The setting is off until you turn it on.

AudioSilo 2.8 also finds [chapters for more episodes](#chapters-for-more-episodes).

## Turn it on

To keep the latest episodes on a device:

1. Open **Downloads** and find the **Automatic downloads** card.
2. Set the picker at the top to **On Wi-Fi** or **Always**. With **Never**, nothing downloads by itself.
3. Under **Keep the latest episodes**, choose **1**, **3** or **5**.

When the episodes are on your device, the line under the setting reads **The latest episodes are ready offline.** Each one is marked **Kept automatically** in the list of downloads.

<!-- screenshot:downloads -->

You can also change it in **Settings > Up next and downloads**.

<!-- screenshot:settings -->

Each device has its own setting. Turning it on for your phone changes nothing on your tablet.

## What it downloads

- **Only episodes your server already has.** It never asks the server to fetch one.
- **Only shows you follow**, and never trailers.
- **Your own downloads go first**, then your next books, then these episodes.
- **It leaves free space on the device**: at least 1 GB, or a tenth of your storage if that's more.

The app looks for new episodes when you open it or come back to it.

## What it removes

The setting removes only episodes it downloaded itself.

| It removes an episode when | It never removes |
|---|---|
| Enough newer ones are on the device | An episode you've started and not finished |
| You finish it | The episode in your player |
| You unfollow the show | An episode you downloaded yourself |

If there's no room for both, the older episode goes before the newer one arrives.

You can remove one of these episodes yourself. The setting then leaves it alone until you restart the app or reload the web player.

Turning the setting off removes nothing.

## Chapters for more episodes

Some shows publish chapters without putting them in the audio file. Until now, AudioSilo read only the chapters in the file. From 2.8, the Bridge looks in three places and uses the first valid list:

1. The audio file itself.
2. The chapter list in the show's feed.
3. The times written in the show notes, such as "12:30 Listener questions".

A line under the episode's chapters says where they came from, such as **Chapters from the show notes**.

The Bridge looks for chapters when it downloads the episode. Episodes your server already has don't get them, unless the Bridge downloads the audio again.

## What you need

- **For the latest episodes**: app 2.8.0 on a phone or tablet. The web player comes with server 2.8.0.
- **For the new chapters**: server 2.8.0 and Bridge 0.8.0.
- **For podcasts in general**: a podcast library, which your admin sets up with a Bridge. See [Podcasts in AudioSilo](/blog/podcasts/).

## Good to know

- **You may get fewer than you chose.** By default, the Bridge downloads only the newest three episodes of a show, so with **5** you may not have five.
- **A finished episode still counts.** If you finish the newest of three, the setting doesn't fetch an older one in its place.
- **In the web player**, **Automatic downloads** starts at **Never**. A browser can't tell Wi-Fi from mobile data, so there **On Wi-Fi** downloads on any connection.
- **Over plain `http://`**, the web player can't keep downloads, so the setting doesn't appear.

## More

The User Guide has all the rules in [Keep the latest episodes](https://docs.audiosilo.app/users/listening/offline-downloads#keep-the-latest-episodes), and [Listen to podcasts](https://docs.audiosilo.app/users/listening/podcasts) covers following shows. To download one episode by hand, read [Download podcast episodes and listen offline](/blog/download-podcast-episodes/).
