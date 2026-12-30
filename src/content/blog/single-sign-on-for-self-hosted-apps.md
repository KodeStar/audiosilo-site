---
title: "Single sign-on for self-hosted apps: OpenID Connect or a sign-in proxy?"
description: "Sign in to self-hosted apps with Authentik, Authelia, Keycloak or Pocket ID: when to use an app's own OpenID Connect, when a sign-in proxy, and what each means for phone apps."
kind: guide
published: 2026-12-04
verified: 2026-12-04
appliesTo: Server 2.7.0 (not released yet)
tags: [single-sign-on, self-hosting, security, admin]
covers:
  - server:oidc
  - server:security
  - server:admin_ui
  - server:web_player
  - app:connect
  - docs:/users/admin/single-sign-on
  - docs:/users/admin/sso/authentik
  - docs:/users/admin/sso/authelia
  - docs:/users/admin/sso/keycloak
  - docs:/users/admin/sso/pocket-id
  - docs:/users/getting-started/remote-access
related:
  - nas-and-sign-in-proxy
  - listen-away-from-home
  - audiosilo-with-traefik
draft: true
---

**Use an app's own OpenID Connect (OIDC) sign-in when it has one, and put a sign-in proxy in front of apps that don't.** OIDC lets the app know who you are, so it can give each person their own account and role. A sign-in proxy only lets people through or turns them away.

Phone apps are the catch. Most can't show a proxy's sign-in page, so a proxy in front of an app's API can lock its phone app out.

## Two ways to put one sign-in in front of many apps

An identity provider, such as Authentik, Authelia, Keycloak or Pocket ID, holds your accounts and passwords. Your apps can use it in two ways:

| | The app's own OIDC | A sign-in proxy (forward auth) |
|---|---|---|
| Who checks the sign-in | The app, with the provider | Your reverse proxy, before the app sees the request |
| The app knows who you are | Yes, from the provider's answer | Only if it trusts a header the proxy adds |
| Accounts and roles per person | Yes | Up to the app |
| Works for an app with no sign-in of its own | No | Yes |
| Phone and TV apps | Keep their own sign-in, often by code or token | Often fail at the proxy's sign-in page |

A sign-in proxy is the quick way to protect an app that was never meant to face the internet. OIDC is the better fit for an app with users of its own.

## Connect an app with OpenID Connect

Every provider names things a little differently, but the steps are the same.

1. **Create a client at the provider.** Some call it an application or a relying party. Pick a confidential client, which gets a secret, unless the app says it is a public client.
2. **Add the redirect URI the app gives you.** This is where the provider sends people back after they sign in. It must match letter for letter, `https` and any trailing `/` included.
3. **Allow the scopes the app asks for.** Almost every app asks for `openid`, `email` and `profile`. Some ask for `groups` too, for roles.
4. **Note three values:** the **issuer** address, the **client ID** and the **client secret**.
5. **Give the three values to the app**, in its settings or its environment, and restart it if it asks you to.

Before you blame the app, check the issuer. Open it with `/.well-known/openid-configuration` added to the end. The provider should answer with a JSON document whose `issuer` field is exactly what you gave the app.

| Provider | Issuer looks like |
|---|---|
| Authentik | `https://auth.example.com/application/o/<app>/`, with the trailing `/` |
| Authelia | `https://auth.example.com` |
| Keycloak | `https://keycloak.example.com/realms/<realm>` |
| Pocket ID | `https://id.example.com` |

## Decide how a sign-in finds its account

The first time someone signs in, the app has to decide which account is theirs. There are three common answers, and they are not equally safe:

- **By username.** Risky. Anyone who can pick a username at the provider can pick yours.
- **By email.** Safe only when the provider says the email is **verified**, and better still if admins are never linked this way. Otherwise someone who changes their email at the provider can take over an admin account.
- **Wait for an admin.** The safest. The sign-in waits until an admin links it to an account.

Check which one an app uses before you turn it on for strangers.

## Keep a way in that doesn't need the provider

When the provider is down, every app that signs in through it is down too. Keep a local admin password on each app you can't do without. Store it where you can reach it without the provider.

Signing out works per app. Signing out of an app usually leaves you signed in at the provider, and turning someone off at the provider usually leaves their app sessions running until they expire. To stop someone at once, disable their account in the app as well.

## Common errors

| Error | Usual cause |
|---|---|
| "Invalid redirect URI" at the provider | The URI at the provider differs from the one the app sends. Check `http` against `https`, the port and the trailing `/`. |
| The app sends `http://` while you use `https://` | The app sits behind a reverse proxy and doesn't know the visitor used HTTPS. Have the proxy send `X-Forwarded-Proto: https`, and tell the app to trust it. |
| "Issuer mismatch" | The issuer in the app's settings differs from the one in the discovery document, often by a trailing `/`. |
| The provider says a scope is invalid | The app asks for a scope the provider doesn't have, often `groups`. Create it at the provider or turn off the app's group rules. |

## The AudioSilo way

AudioSilo 2.7 has OpenID Connect built in. The admin console and the web player your server serves get a **Sign in with** button for your provider.

- **Accounts.** A provider-verified email links to the one ordinary account that has it. An admin's account is never linked by email. Anyone else waits under **Waiting sign-ins** until you link them, unless you turn on **Make accounts for new people**, for everyone or for one group.
- **Roles.** An **Admin group** at your provider can decide who is an admin.
- **Phone apps.** The iOS and Android apps keep signing in by QR code, invite or password. Behind a sign-in proxy, they can send the headers the proxy accepts, such as a Cloudflare Access service token.
- **A way in.** An admin with a password can still sign in while the provider is down, and the `reset-admin` command sets a new admin password.

The setup, with pages for Authentik, Authelia, Keycloak and Pocket ID, is in [Single sign-on](https://docs.audiosilo.app/users/admin/single-sign-on) in the User Guide. For the proxy route, see [Behind a sign-in proxy](https://docs.audiosilo.app/users/getting-started/remote-access#behind-a-sign-in-proxy).
