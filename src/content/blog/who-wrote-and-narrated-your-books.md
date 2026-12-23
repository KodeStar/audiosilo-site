---
title: "See who wrote and narrated your audiobooks"
description: "From AudioSilo 2.8, opening an author or narrator shows their portrait and a short description of who they are, in the player and the admin console."
kind: feature
published: 2026-12-23
verified: 2026-12-23
appliesTo: Server 2.8.0, app 2.8.0 (not released yet)
tags: [metadata, library, player, admin]
covers:
  - server:metadata
  - server:person_portraits
  - server:person_descriptions
  - server:admin_ui
  - meta:intake
  - app:library
  - app:book-page
  - app:settings
  - docs:/users/listening/browsing
  - docs:/users/listening/settings
  - docs:/users/admin/books
  - docs:/users/admin/health
  - docs:/users/admin/server
  - docs:/users/community/meta-site
related:
  - fix-covers-and-series
  - smarter-bulk-matching
  - help-complete-the-community-database
draft: true
---

From AudioSilo 2.8, opening an author or narrator in the player or the admin console shows their portrait and a short description of who they are. The description is usually two sentences. Not everyone has both yet.

This is the description of Agatha Christie:

> Agatha Christie (1890–1976) was an English author of detective fiction who created Hercule Poirot and Miss Marple. She wrote The Murder of Roger Ackroyd and the play The Mousetrap, and also published novels as Mary Westmacott.

## Where you see it

- **In the player:** tap the author's or narrator's name on a book's page, or choose someone under **Authors** or **Narrators** in the **Library** tab.
- **In the admin console:** click a name in **Library > Authors** or **Library > Narrators**.

The portraits are illustrations, not photos. You can change their style in the player, or show initials instead, in **Settings > Appearance > Portraits**. The description shows whichever you choose.

## What it needs

- **Server 2.8.0**, and **app 2.8.0** on a phone or tablet. The web player comes with the server.
- **Look up community metadata** turned on by an admin, in **Server > Settings > Community metadata**.
- **A book the community database knows.** At least one of the person's books must be matched. An ASIN or ISBN in a file's tags isn't enough on its own. To match the rest of your library, use [Match automatically](https://docs.audiosilo.app/users/admin/health#matching-every-book-at-once) in **Health**.

## If someone shows nothing

- **Their books are new, or newly matched.** The server looks for new people once a day, and also after a scan or a match, at most once an hour.
- **The database has nothing for them yet.** About 5,500 people have a description so far. Some people have only a portrait, and some have neither.
- **Two authors, or two narrators, share the name.** If your books credit both, the server shows nothing for either.
- **Your books spell the name differently.** "Christie, Agatha" doesn't match "Agatha Christie".
- **You tapped a credit with two or more names.** The player opens them together, with no portrait or description. Open each person from **Authors** or **Narrators** instead.

## Where descriptions come from

Descriptions come from the community database, [AudioSilo Meta](https://meta.audiosilo.app), and are in the public domain. The facts in each one come from a web page about that person, and the wording is never copied.

A description says little about a living person's private life. It gives at most a birth year and a country. Family, health, religion and politics stay out, unless they are the subject of the person's books. The [guide to writing descriptions](https://github.com/KodeStar/audiosilo-meta/blob/main/PEOPLE-DESCRIPTIONS.md) has all the rules.

## Report a mistake

You can't edit a description in the console. To correct one, or send a missing one, open the person's page on AudioSilo Meta and select **Report a problem with this person**. You need a GitHub account. The User Guide has [the steps for filling in the form](https://docs.audiosilo.app/users/community/meta-site#a-persons-description).

Once your correction is accepted, your server can take about a week to show it.

## Good to know

- **Descriptions are in English**, whatever language the player or console uses.
- **Your phone or browser never contacts fanart.tv**, which hosts the portraits. Your server downloads them.

## More

The User Guide covers [authors and narrators in the player](https://docs.audiosilo.app/users/listening/browsing#authors-and-narrators), [authors and narrators in the console](https://docs.audiosilo.app/users/admin/books#authors-and-narrators) and [what community metadata lookups send](https://docs.audiosilo.app/users/admin/server#community-metadata).
