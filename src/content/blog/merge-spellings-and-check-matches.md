---
title: "Merge two spellings of an author, and see what a match will write"
description: "In AudioSilo 2.7, merging two spellings of an author, narrator or series changes every book or none, and so does Undo. The Match dialog ticks what a match run would write."
kind: feature
published: 2026-12-04
verified: 2026-12-04
appliesTo: Server 2.7.0 (not released yet)
tags: [admin, metadata, matching, library]
covers:
  - server:match
  - server:metadata
  - server:health
  - server:series
  - server:duplicates
  - server:bulk-edit
  - server:upcoming
  - server:admin_ui
  - docs:/users/admin/books
  - docs:/users/admin/health
  - docs:/users/admin/console-tour
related:
  - tidy-a-big-library
  - fix-covers-and-series
  - smarter-bulk-matching
draft: true
---

AudioSilo 2.7 makes tidying a library in the admin console safer. Merging two spellings of an author, narrator or series now changes every book or none, and its **Undo** does the same. The Match dialog now ticks exactly what accepting will write, and a match run lists every reason it held a book back.

## Merge two spellings of a person

When two names in **Library > Authors** or **Library > Narrators** look alike, a suggestion appears above the list, for example "“Sanderson, Brandon” looks like Brandon Sanderson".

To merge them, select **Merge authors** (or **Merge narrators**). The suggested spelling is saved as your edit on every book with the other one. The merge covers the library you picked, or all book libraries if you picked none.

Only a whole credit changes. Merging “Sanderson, Brandon” into “Brandon Sanderson” leaves “Sanderson, Brandon & Janci Patterson” as written.

The merge changes every matching book or none of them. It changes nothing if more than 5,000 books would change.

## Merge two spellings of a series

**Health > Series spelled several ways** lists a series that books in one library spell differently in capitals, accents, punctuation or spacing. Pick the spelling you want listeners to see and select **Use this spelling**.

Every book's main series takes that spelling, and each book keeps its place in the series. A book that lists the series only as an additional series keeps its own spelling.

## Undo a merge

Select **Undo** in the confirmation. Each book gets back its earlier name, whether that was your edit or the community value. A name that came from the book's files or folder follows them again.

Undo skips a book whose name someone has changed or reverted since, or that a scan found had moved. It restores the others and lists up to three of the skipped books.

## The Match dialog ticks what accepting writes

On a book's page, **Match with community metadata** (or **Compare with community**) shows the community values for the edition you picked. The ticks under **Take** are now worked out by the server, the same way a match run with **Use community values** decides what to write.

- Fields you edited start unticked.
- The cover starts unticked when the book already has one.
- With the default ticks, **Accept** writes the same values a match run would.

The book's **Community metadata** card then says how and when the book was matched. For example, it says when a match was made by a match run, or to the book's store listing or its LibriVox recording.

## A held match lists every reason

In a **Match automatically** run, a row under **To review** marked **Held for review** now lists every reason that applies to that book:

- An ASIN or ISBN from the tags points to a work whose title or series position doesn't fit.
- That identifier names another book, so the run searched by title instead.
- The community lists only dramatizations, and the server couldn't tell which is yours.
- The recording's length differs from your book's by more than 10%, or 20% when your book's narrator reads it.

## Ignore one duplicate at a time

In **Health > Likely duplicates**, **They're different books** hides one group, or one pair from two libraries, and deletes nothing. Other pairs that include the same book stay listed. To bring one back, choose **Show ignored**, then **Suggest as duplicates again** on its card. A pair from two libraries needs **Include other libraries** on first.

## Also in the console

- **Check now** runs the upcoming releases check on demand, under **Server > Settings > Community metadata**.
- **Listening now** on the overview shows one card for each person and book.
- The ordinary account role is now called **Listener**.

## More

The User Guide covers merges in [Merging two spellings](https://docs.audiosilo.app/users/admin/books#merging-two-spellings) and [Series spelled several ways](https://docs.audiosilo.app/users/admin/health#series-spelled-several-ways), and the Match dialog in [Matching with community metadata](https://docs.audiosilo.app/users/admin/books#matching-with-community-metadata).
