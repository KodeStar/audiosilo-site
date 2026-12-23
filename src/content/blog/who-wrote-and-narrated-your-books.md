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
  - app:library
  - app:book-page
  - app:settings
  - docs:/users/listening/browsing
  - docs:/users/listening/settings
  - docs:/users/admin/books
  - docs:/users/admin/server
  - docs:/users/community/meta-site
related:
  - fix-covers-and-series
  - smarter-bulk-matching
  - help-complete-the-community-database
draft: true
---

From AudioSilo 2.8, opening an author or narrator shows you who they are. Their portrait and a short description, usually two sentences, appear above their books. You see them in the player and in the admin console.

This is the description of Agatha Christie:

> Agatha Christie (1890–1976) was an English author of detective fiction who created Hercule Poirot and Miss Marple. She wrote The Murder of Roger Ackroyd and the play The Mousetrap, and also published novels as Mary Westmacott.

## Where you see it

- **In the player:** tap the author's or narrator's name on a book's page, or choose someone under **Authors** or **Narrators** in the **Library** tab.
- **In the admin console:** click a name in **Library > Authors** or **Library > Narrators**.

The portraits are illustrations, not photos. In the player, **Settings > Appearance > Portraits** switches between **Painted**, **Engraved**, **Flat** and **Initials**. The description shows whichever you choose.

## What it needs

- **Server 2.8.0**, and **app 2.8.0** on a phone or tablet. The web player comes with the server.
- **Look up community metadata** turned on by an admin, in **Server > Settings > Community metadata**.
- **A book the community database knows.** The server finds people through your books, so at least one of a person's books must be matched, or have an ASIN or ISBN the database holds. **Match automatically** in **Health** looks for a match for every unmatched book.

The server looks for new people once a day, and also after a scan or a match, at most once an hour. A new person's portrait and description can take that long to appear.

## Not everyone has one yet

About 5,500 people have a description so far. Some people have only a portrait, and some have neither. For someone with neither, the page looks as it did before.

If your books credit two different people under the same name, the server shows neither of them. No portrait is better than the wrong face.

## What a description says

Portraits and descriptions come from the community database at [AudioSilo Meta](https://meta.audiosilo.app). The descriptions of people are in the public domain, so anyone can use them, in any app.

Each one follows a [public guide to descriptions](https://github.com/KodeStar/audiosilo-meta/blob/main/PEOPLE-DESCRIPTIONS.md):

- **The facts come from a web page about that person**, and the database records which page. The wording is our own, never copied.
- **Only facts that last.** A description names books, a career or a dated award. It leaves out "best known for", "upcoming" and the number of books someone has narrated.
- **Little about a living person's private life.** It gives at most a birth year and a country. Family, health, religion, politics and home town stay out, unless they are the subject of the person's books.

## Report a mistake

To correct a description, or send a missing one, use the person's page on AudioSilo Meta. You need a GitHub account.

1. Search [AudioSilo Meta](https://meta.audiosilo.app) for the person and open their page.
2. Select **Report a problem with this person**. A form opens on GitHub.
3. Under **Field**, enter `description`.
4. Under **Corrected value**, write one to three sentences in English, in your own words.
5. Under **Evidence / source**, paste the address of the page your facts come from.
6. Tick the public domain box and submit the form.

Your correction is then filed for review. Once it's accepted, your server can take about a week to show it.

## Good to know

- **Books by several people.** On a book's page, tapping a credit with two or more names opens them together, with no description. Open each person from **Authors** or **Narrators** instead.
- **Descriptions are in English**, whatever language the player or console uses.
- **You can't edit them in the console.** A correction on AudioSilo Meta reaches everyone.
- **Your server fetches everything.** It downloads the portraits from fanart.tv, which hosts them. Your phone or browser never contacts fanart.tv.

## More

The User Guide covers [authors and narrators in the player](https://docs.audiosilo.app/users/listening/browsing#authors-and-narrators), [authors and narrators in the console](https://docs.audiosilo.app/users/admin/books#authors-and-narrators) and [what community metadata lookups send](https://docs.audiosilo.app/users/admin/server#community-metadata).
