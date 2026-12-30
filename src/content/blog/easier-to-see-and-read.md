---
title: "Easier to see and read: high contrast, larger text and a full-page reader"
description: "In AudioSilo 2.7, the player's themes meet WCAG AA contrast, High contrast follows your device or a setting, larger text fits every screen, and the ebook reader hides its top bar."
kind: feature
published: 2026-12-04
verified: 2026-12-04
appliesTo: iOS and Android app 2.7.0, and the web player in server 2.7.0 (not released yet)
tags: [player, accessibility, settings, reader]
covers:
  - app:settings
  - app:reader
  - app:full-player
  - app:library
  - app:book-page
  - server:admin_ui
  - docs:/users/listening/settings
  - docs:/users/listening/reading-the-ebook
  - docs:/users/admin/console-tour
related:
  - player-tips
  - ebook-reader
  - read-along
draft: true
---

AudioSilo 2.7 makes the player easier to see and read. Its Light and Dark themes now meet the WCAG AA contrast level, and a new **High contrast** setting makes text, borders and status colours stronger. Larger text stacks and wraps instead of running off the screen, and the ebook reader hides its top bar while you read.

This comes with the 2.7.0 apps for iPhone, iPad and Android, and the web player your 2.7.0 server serves.

## High contrast

High contrast turns on by itself when your device asks for more contrast:

| Where | Device setting |
|---|---|
| iPhone and iPad | Settings > Accessibility > Display & Text Size > **Increase Contrast** |
| Android | **High contrast text** in the accessibility settings (**Outline text** on Android 16) |
| Web player | Your browser's more-contrast preference. On a Mac, browsers follow **Increase contrast** in System Settings > Accessibility > Display |

To turn it on for AudioSilo only, open **Settings > Appearance** and set **High contrast** to **On**. The player now uses high contrast in Light and in Dark.

With high contrast on:

- Text, borders and field outlines get darker in Light and lighter in Dark. Grey secondary text changes the most.
- Pink text and status colours, such as warnings and errors, get stronger.
- Progress bars and sliders show an outline along their full length, including the book timeline and series progress.

The layout stays the same.

## Larger text

The player follows your device's text size. In the web player, that is your browser's font size. With large text:

- A setting's control moves below its name, and large headings grow up to twice their usual size.
- Titles and authors' names wrap under their covers in the Library.
- The play, skip and chapter buttons grow up to one and a half times their usual size.
- On a tablet or computer, the player bar can move its buttons and the chapter scrubber below the book, so the scrubber stays wide enough to drag.
- On Android, only the selected tab shows its name when names don't fit. TalkBack still reads every name in full.

## Screen readers

The player works with VoiceOver, TalkBack and screen readers in a browser. In 2.7, a sheet such as speed, sleep timer or chapters keeps the screen reader inside it until you close it.

## The ebook reader hides its top bar

The reader's top bar now hides while you read, so only the page is on screen. It hides 4 seconds after it appears, and when you turn the page. In the apps, the status bar hides with it.

- To show the bar, tap the middle of the page. Tap it again to hide it.
- With a keyboard, press **Tab**.
- To keep the bar on screen, open **Reading settings** and turn off **Hide while reading**.

The bar stays while **Contents** or **Reading settings** is open, and while VoiceOver or TalkBack is on. **Page colours** in **Reading settings** now include **Black**.

## In the admin console

The console shows a clear ring around the button, switch, tab or choice you reach with the keyboard.

## More

The User Guide covers all of this in [Accessibility](https://docs.audiosilo.app/users/listening/settings#accessibility) and [Read the ebook](https://docs.audiosilo.app/users/listening/reading-the-ebook).
