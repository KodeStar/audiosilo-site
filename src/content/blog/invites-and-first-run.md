---
title: "Invites that work on a phone, and a first run that starts with your account"
description: "In AudioSilo 2.7, an invite opened on a phone leads with the app, a dropped sign-in can be retried, setup starts with your own account, and reset-admin recovers a lost password."
kind: feature
published: 2026-12-04
verified: 2026-12-04
appliesTo: Server 2.7.0 and the 2.7.0 apps (not released yet)
tags: [invites, pairing, setup, admin, self-hosting]
covers:
  - server:invites
  - server:setup
  - server:addresses
  - server:tls
  - app:connect
  - docs:/users/listening/connecting
  - docs:/users/getting-started/first-run
  - docs:/users/getting-started/remote-access
related:
  - pair-your-phone
  - first-run-setup
  - listen-away-from-home
draft: true
---

AudioSilo 2.7 makes the first steps easier for the person who runs the server and for the people they invite. An invite opened on a phone now leads with getting the app. A sign-in that drops can be tried again. And setup starts with **Your account**, where you choose your own username and password.

## Invites on a phone

Most people open an invite link on the phone they will listen on. The invite page now does what a phone needs:

- It leads with getting the app, with App Store and Google Play links. An Android phone without Google Play gets a link to the APK.
- **Open in app** signs the app in once it is installed. **Open web player** listens in the browser with nothing to install.
- The wording says to scan the QR code with the AudioSilo app. The phone's camera app opens a web page instead.

Opening the page doesn't use up the invite.

## If the connection drops while signing in

A sign-in uses one of the invite's uses. If the connection drops part way, keep the player open on the same device. Once you are back online, tap **Try the link again**, or **Sign in** again on the invite code screen.

You can retry once, within a minute of the first attempt, without using another of the invite's uses. If the server confirms this device already used the invite, the player says so and offers password sign-in or a new invite.

## The app starts with Scan a QR code

The app's connect screen now leads with **Scan a QR code** and says where to find one:

- **If you run the server**, open the admin console, go to **People**, your name, then **Pair a device**.
- **If someone invited you**, the QR code is on your invite page. Open the link on a computer and scan it from there.

## Behind a reverse proxy, links use https

When the server sits behind a proxy listed in `trusted_proxies`, and the proxy says the visitor used HTTPS, pairing and invite links and QR codes now use `https`. This works even with no public address set.

## Move a phone from http to https

If you started on a plain `http://` address and now have HTTPS, you don't need to sign out. On the phone:

1. Tap **Add a server** in the profile menu.
2. Enter the server's `https://` address and sign in to the same account.

The app moves its saved connection to the new address. Your downloads, your place in each book and your settings stay.

## First run: choose your own account

**Set up your server** in the console now starts with **Your account**. Choose the username and password you will sign in with. The username is also what you type in the apps.

- If you signed in with the password from the server's log, the step asks for a new one.
- **Keep admin and this password** skips the step.
- Saving a new password ends the one-time auth code from the log.

Setup can also run an Audiobookshelf import, and it suggests the Audible marketplace nearest to you for matching.

## Lost the first password

Until an admin signs in with a password, every server start prints a reminder in the log: where the password is, and how to set a new one. The command is `reset-admin`. It sets a new admin password and prints it once. With Docker Compose:

```sh
docker compose exec -u 1000:1000 audiosilo audiosilo --data /data reset-admin
```

After `-u`, use your `PUID:PGID`. The reminder prints the right ones. The command works while the server runs, and signs out every session that used the old password within a minute.

## Good to know

- For an install set up by script, `AUDIOSILO_SETUP_SKIP=true` (or `setup.skip` in `config.yaml`) skips the first-run setup.
- The phone apps sign in by QR code, invite or password. Single sign-on is for the console and the web player.

## More

The User Guide covers invites in [Connect the app to your server](https://docs.audiosilo.app/users/listening/connecting), the account step and `reset-admin` in [Set up your server](https://docs.audiosilo.app/users/getting-started/first-run), and the move to HTTPS in [If the proxy sends http:// on to https://](https://docs.audiosilo.app/users/getting-started/remote-access#http-to-https).
