---
title: "New books fill in their own details: match on add"
description: "In AudioSilo 2.7, the server matches new books to the community database after a scan. Confident matches replace raw file tags. Your edits stay, and doubtful ones wait for you."
kind: feature
published: 2026-12-04
verified: 2026-12-04
appliesTo: Server 2.7.0 (not released yet)
tags: [metadata, matching, admin, library]
covers:
  - server:match
  - server:metadata
  - server:metadata-mirror
  - server:health
  - server:scanner
  - server:setup
  - server:import
  - meta:match
  - docs:/users/admin/server
  - docs:/users/admin/health
  - docs:/users/admin/books
  - docs:/users/admin/librivox
  - docs:/users/getting-started/first-run
related:
  - smarter-bulk-matching
  - fix-covers-and-series
  - organize-audiobook-folders
draft: true
---

AudioSilo 2.7 can match new books for you. After a scan adds books, the server looks each one up in the community database and applies the matches it is confident about. A new book shows its real title, author, narrator and series instead of its raw file tags.

The switch is **Match new books when they are added**, in **Server > Settings > Community metadata**. It is on for a new server and off for a server upgraded from 2.6.

## What happens after a scan

The server waits until the scan has finished. Then it matches the new books in one background batch. A first scan of a big library is matched the same way, once, at the end.

For each new book, the server:

1. Looks it up by its own ASIN or ISBN, including one from an Audiobookshelf `metadata.json` beside the book.
2. Otherwise searches the community database with the book's details, as **Find matches** in Health does. An ASIN or ISBN in the file tags is only a hint for that search. It makes a confident match only when the title, series and length fit.
3. Applies a **confident** match. Anything less certain waits for you.

A confident match is the same rule a **Match automatically** run in Health uses. The score is 90% or more, it usually leads the next candidate by 10 points, and the recording's length is close to your files.

## What a match changes

A confident match writes the community title, author, narrator, series and the other details the match dialog would tick. These can replace values that came from file tags or folder names.

Two things never change:

- **Fields you edited or locked** keep your values.
- **A book whose own ASIN or ISBN the community doesn't know** keeps the details it arrived with.

A book that arrived with its own ASIN or ISBN is refreshed from its community record under the same rule. If that recording's length differs too much from your files, the book keeps its details and the suggestion waits for review.

## Review what it wasn't sure of

To see what an automatic run did, open **Health** and look at the **Match automatically** card. An automatic run is marked **Matched when added**, and the card says **Matching new books...** while a batch waits or runs.

When the run has held suggestions:

1. Select **Review and apply** on the card.
2. Under **To review**, tick the matches that are right, or use **Match by hand**.
3. Select **Apply to *N* books**.

The books you ticked take their matches. The confident ones were applied already. The settings row also shows how many books the last automatic run filled in, with a link to Health.

## Undo a match

Undo works as it does for any match:

- **Unlink** on a book's page removes its community values and cover, and keeps your edits.
- **Revert** beside a field restores the value underneath it.
- **Clear community matches**, under the settings' **Danger zone**, removes every community match in one library or all of them. This can't be undone.

The book's **Community metadata** card says **Matched automatically** and when. A routine rescan leaves an unlinked book alone, so it doesn't come back matched.

## Turning it on for an existing server

Turning the switch on covers books added from then on. It doesn't sweep through the books already in your library.

To match those, use **Match automatically** in Health. That run asks you what to write and lets you check every match before it changes anything (see [Match automatically gets more of your library right](/blog/smarter-bulk-matching/)).

## Books from LibriVox

A book you add with **Find on LibriVox** now takes its recording's title, author and narrator after the download. This works even with **Match new books when they are added** switched off, because you chose the recording yourself. It needs **Look up community metadata** on.

## Good to know

- It needs **Look up community metadata** on. While that is off, nothing is matched. Books added meanwhile go into the next batch after it is back on.
- Matching on add sends the same search terms as a match you start yourself: the book's tags, up to three folder names and its length. Full paths and who is listening stay on your server. See [What matching sends](https://docs.audiosilo.app/users/admin/books#what-matching-sends).
- A wrong ASIN in a file tag can still look confident. While matching on add is on, check new books on their pages, and correct the tag or match the book by hand.
- When a lookup fails, for example because the service didn't answer in time, a later automatic run tries that book again, up to three times over the next hour. After that, the book stays under **Not matched to community metadata** in Health for you.
- If the community service doesn't answer at all, the server waits an hour before matching new books again. The settings row and the Health card say when.
- One scan can produce two runs: one that looks books up by their own ASIN or ISBN, and one that searches for the rest.
- The first-run setup's community metadata step shows the switch too.

## More

The User Guide covers the switch in [Match new books when they are added](https://docs.audiosilo.app/users/admin/server#match-new-books-when-they-are-added), and reviewing held matches in [Matching every book at once](https://docs.audiosilo.app/users/admin/health#matching-every-book-at-once).
