---
title: "AudioSilo Server 2.7: books that match themselves, LibriVox, single sign-on, Wear OS"
description: "New books fill in their own details, free LibriVox books in a few taps, single sign-on for the console and web player, a Wear OS app, edited chapters and offline podcast episodes."
kind: release
published: 2026-12-10
updated: 2026-12-11
verified: 2026-12-11
appliesTo: Server 2.7.0 and 2.7.1 with their bundled web player, apps 2.7.0 and 2.7.1, Bridge 0.7.0
tags: [release, server, metadata, librivox, sso, wear-os, podcasts, bridge]
covers:
  - app:stores
  - app:wear-os
  - app:watch
  - app:podcasts
  - app:downloads
  - app:connect
  - app:settings
  - app:reader
  - app:book-page
  - app:web-player
  - app:save-pace
  - app:librivox
  - server:match
  - server:metadata
  - server:librivox
  - server:oidc
  - server:chapters
  - server:podcasts
  - server:notifications
  - server:invites
  - server:setup
  - server:scanner
  - server:libraries
  - server:install
  - server:migrations
  - server:backups
  - server:duplicates
  - server:security
  - server:bridge
  - bridge:librivox
  - bridge:readalong
  - bridge:audible
  - docs:/users/admin/server
  - docs:/users/admin/librivox
  - docs:/users/admin/single-sign-on
  - docs:/users/admin/books
  - docs:/users/admin/notifications
  - docs:/users/listening/wear-os
  - docs:/users/listening/apple-watch
  - docs:/users/listening/settings
  - docs:/users/getting-started/first-run
  - docs:/users/getting-started/remote-access
  - docs:/users/getting-started/running-a-bridge
  - docs:/users/troubleshooting
related:
  - wear-os
  - add-books-from-librivox
  - download-podcast-episodes
  - nas-and-sign-in-proxy
  - one-tab-plays-at-a-time
  - saves-once-a-minute-in-the-background
  - back-up-before-upgrading
  - server-2-6
revisions:
  - date: 2026-12-11
    note: "v2.7.1: High contrast is now System, On or Off, and Off keeps the normal colours. App 2.7.1 is the one going to the App Store and Google Play."
---

AudioSilo Server **2.7.0** came out on 10 December, and **2.7.1** on 11 December. New books can now fill in their own details from the community database. An admin can add free LibriVox books in a few taps. The console and the web player can sign people in through your identity provider, and Android phones get a Wear OS watch app. In 2.7.1, **High contrast** can be turned off.

**Bridge 0.7.0**, out the same day, downloads those LibriVox books and adds an agent backend for any OpenAI-compatible endpoint, including Ollama or LM Studio on your network.

**Where it runs:** the new player features are in the **web player bundled with the server** (`/web`) and in **app 2.7.1**, the first App Store and Google Play release with them. It is on its way to both stores. App 2.7.0 came out only for Android. You can install it now from the APK on [its GitHub release](https://github.com/KodeStar/audiosilo-frontend/releases/tag/v2.7.0) (see [Android without Google Play](https://docs.audiosilo.app/users/listening/mobile-apps#android-without-google-play)). Older apps keep working with the new server.

## How to update

1. Run `docker compose pull && docker compose up -d`, or install from [GitHub Releases](https://github.com/KodeStar/audiosilo-server/releases). Docker still needs to be **20.10.10 or newer**.
2. Coming from 2.6.0, 28 database migrations run on the first start, and 2.7.1 adds none. The server first copies your database into its backups folder ([how to back up before you upgrade](/blog/back-up-before-upgrading/)). While they run, it answers **AudioSilo is starting**.
3. If you run a Bridge, update it to **0.7.0** (`ghcr.io/kodestar/audiosilo-bridge`) alongside the server. LibriVox, the OpenAI-compatible agent and the read-along repairs need both.

The first scan after the update reads some books once more, mostly those with MP3s, so a few show a corrected length. Your own title edits stay.

## New books fill in their own details

**Match new books when they are added** is a new switch in **Settings > Community metadata**. After a scan adds books, the server matches them in one batch. A confident match fills in the title, author, narrator and series, so a new book stops showing its raw file tags. Books it isn't sure of wait in **Health** for you.

It's on for a new server and **off for a server updated from 2.6.0**. Your edits and locked fields are never written over, and **Unlink** and **Revert** undo it. See [Match new books when they are added](https://docs.audiosilo.app/users/admin/server#match-new-books-when-they-are-added).

## Add free books from LibriVox

**Find on LibriVox**, in the console and for admins in the player, searches LibriVox's public-domain recordings. Pick one and your Bridge downloads it from archive.org into a books library. It arrives matched to its recording, with the recording's title, author and narrator. A book matched to a LibriVox recording shows **Also free on LibriVox** on its page.

It needs community metadata on, a Bridge on 0.7.0 and a library the Bridge shows as **Ready**. See [Add free LibriVox audiobooks to your library](/blog/add-books-from-librivox/).

## Single sign-on

The console and the web player can show a **Sign in with** button for your identity provider: Authentik, Authelia, Keycloak, Pocket ID or any OpenID Connect provider. You decide who gets an account and who is an admin. A sign-in from someone with no account can wait for you to link it.

The provider is set in `config.yaml` or the environment and needs a public address. The phone apps keep signing in by QR code, invite or password. See [Single sign-on](https://docs.audiosilo.app/users/admin/single-sign-on).

## Wear OS, and a better Apple Watch

The **Wear OS app** plays books downloaded to the watch without your phone, and sends your listening to your server when it can connect. Set it up from the **Wear OS watch** card on your Android phone's account page, then use **Send to watch** on a book. It was tested on the Wear OS emulator, not yet on a real watch.

The Wear OS app is coming to Google Play. Until then, it is on [the app's GitHub release](https://github.com/KodeStar/audiosilo-frontend/releases/tag/v2.7.0) as `AudioSilo-wear-2.7.0.apk`. Install the phone and watch apps from the same place, because they only talk to each other then. See [AudioSilo on Wear OS](/blog/wear-os/).

On **Apple Watch**, iPhone app 2.7.1 can send the original files of a book whose every part is AAC (M4B, M4A or MP4), instead of the watch copy. It shows both sizes and asks. See [Watch copy or original quality](https://docs.audiosilo.app/users/listening/apple-watch#watch-copy-or-original-quality).

## Edit chapters, keep recordings together

An admin can **edit a book's chapter times and titles** in the console. Your list comes first, ahead of the files' own chapters, community chapters and the Bridge's, and a downloaded book takes it too. See [Edit chapter times and titles](https://docs.audiosilo.app/users/admin/books#edit-chapter-times-and-titles).

When you have **more than one recording of a book**, such as another narrator or a dramatization, the book page lists the others and a series shows one spine per book. See [More than one recording of a book](https://docs.audiosilo.app/users/listening/book-page#more-than-one-recording-of-a-book).

## Podcasts: offline episodes and notifications

**Download for offline** now works on a podcast episode, in the apps and the web player. An episode not yet on your server is fetched there first. See [Download podcast episodes and listen offline](/blog/download-podcast-episodes/).

The server can also notify you of new episodes, a feed that keeps failing and a feed that is back. When the Bridge loses its internet connection, the server pauses routine feed checks instead of marking every feed as failing. See [Notifications: Podcasts](https://docs.audiosilo.app/users/admin/notifications#podcasts).

## Sign-in proxies, invites and first run

- **Proxy headers:** the iOS and Android apps can send the headers a sign-in proxy accepts, such as a Cloudflare Access service token. See [Running AudioSilo on a NAS or behind a sign-in proxy](/blog/nas-and-sign-in-proxy/).
- **Invites** open a page that works on a phone, with links to the app stores. If the connection drops, **Try again** signs in without using up the invite.
- **Moving to https:** sign in again at your server's `https://` address and the app keeps your downloads, places and settings.
- **First run** starts with **Your account**, where you choose your own username and password. A lost first-run password can be reset with `audiosilo reset-admin`. See [First run](https://docs.audiosilo.app/users/getting-started/first-run).

## Easier to see and read

The themes meet WCAG AA contrast, and **Settings > Appearance** has **High contrast**. 2.7.1 changed how it works (see below). Layouts stack and wrap at larger text sizes, and screen readers get proper modal sheets. See [Accessibility](https://docs.audiosilo.app/users/listening/settings#accessibility).

The ebook reader hides its top bar while you read. Tap the middle of the page to bring it back. Page colours include **Black**.

## 2.7.1: High contrast is System, On or Off

2.7.1 changes only the player's **High contrast** setting:

- **High contrast no longer outlines every card, row and button.** It makes text and status colours stronger and sets cards apart by their colour. In **Dark** the cards are a step lighter. In **Light** they are white on a slightly darker page.
- **Settings > Appearance > High contrast is System, On or Off.** **System**, the default, follows your device's contrast setting. **Off** keeps the normal colours even when your device asks for more contrast. If you had it **On**, it stays on.

It is in the web player bundled with server 2.7.1 and in app 2.7.1. Nothing changes in `config.yaml`, and the Bridge stays on 0.7.0. See [High contrast](https://docs.audiosilo.app/users/listening/settings#high-contrast).

## The web player, one tab at a time

In the web player, only one tab plays at a time, and two tabs on one book share its place. See [One tab plays at a time](/blog/one-tab-plays-at-a-time/).

In the background, or with a downloaded book, the apps and the web player send your place once a minute instead of every 15 seconds. See [The player saves once a minute in the background](/blog/saves-once-a-minute-in-the-background/).

## Steadier on NAS shares and big libraries

- **Slow or hung shares** (NFS, SMB, rclone, Unraid user shares) no longer hold up scans, streams, covers or shutdown. **Stop** ends a scan within about 2 seconds, and books on a share that stopped answering stay in the library.
- **The scanner** can run without ffprobe, reads the real length of variable-bitrate MP3s, and finds Chinese, Japanese and Korean titles in search.
- **Docker:** the image has a health check, and `setup.skip` skips first-run setup for scripted installs. A permission problem names the folder and the fix in the log ([Permission denied](https://docs.audiosilo.app/users/troubleshooting#permission-denied)).
- **Faster pages** on large libraries: Health, Activity, the Books filters and Series.

## Matching and the console

- **The Match dialog shows exactly what accepting will write**, and a match run shows every reason it held a book.
- **Merge two spellings** of a person or series, with **Undo**. See [Merging two spellings](https://docs.audiosilo.app/users/admin/books#merging-two-spellings).
- **Ignore** one duplicate comparison or group at a time.

## Bridge 0.7.0

- **Add from LibriVox** (above).
- **An OpenAI-compatible agent backend** for characters, recaps and descriptions: the OpenAI API, a router, or Ollama or LM Studio on your network. See [Use an OpenAI-compatible endpoint](https://docs.audiosilo.app/users/getting-started/running-a-bridge#use-an-openai-compatible-endpoint).
- **Read-alongs:** a regeneration soon after the last run reuses the kept transcript, and a repair never replaces a chapter's text with a cut-short re-run.
- **Audible:** box sets match the right folders, **Not this book** is honoured, and pending preorders are found in your orders.

## Fixes

- **Visiting the console after a server update no longer erases the web player's saved downloads** (broken since 2.3.0).
- **The web player works offline** after one online visit.
- **Removing the download of the book you're playing** keeps it playing from the server.
- **MKA books show their embedded cover.**
- **Undo of Mark as finished** never moves your place back, and a book finished offline shows as finished.
- **Bookmarks** made offline land exactly once.
- **Chromecast** recovers from refused and stalled streams, with **Retry** when the TV drops a book.
- **Upcoming** no longer shows a book you have as missing when its title names its volume.
- **Search** reads **50+** at its limit instead of showing that as the total.

## Good to know

- **Links out of a library are no longer followed.** A symbolic link or Windows junction leading outside a library folder is ignored. Point the library at the real folder instead.
- **`config.yaml` now holds only the settings you changed**, so future changes to defaults reach your server.
- **Going back to 2.6.x:** restore the backup taken before the upgrade. A backup made by 2.7.0 or 2.7.1 is refused by an older server.
- **A 2.6.0 player open during a long start** can keep showing "Couldn't load" until you tap **Retry** or reload. A 2.7.0 player picks up by itself.
- **What was tested on hardware:** the apps on an iPhone and a Pixel, and Chromecast on a TV. The watch apps ran on the simulator and the emulator. Android Auto, CarPlay in a car and headset buttons are still to be checked on real hardware.
- **Known issue:** on Android, a cast session isn't picked up again after the app restarts.

Every change to the player API is additive, so existing iOS, Android and web players keep working. The full notes: [v2.7.0](https://github.com/KodeStar/audiosilo-server/releases/tag/v2.7.0), [v2.7.1](https://github.com/KodeStar/audiosilo-server/releases/tag/v2.7.1) and [Bridge v0.7.0](https://github.com/KodeStar/audiosilo-bridge/releases/tag/v0.7.0).
