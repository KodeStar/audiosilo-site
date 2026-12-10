/**
 * Availability switches. Every sentence on the site that depends on what is
 * in which store reads from here, so the owner can flip wording in one place
 * when a release lands. Both stores first carried the redesign at 2.0.0 (App
 * Store 2026-10-10, Google Play 2026-10-12; FACTS.md sections 0 and 4). As of
 * 2026-11-08 the App Store has 2.6.0 and Google Play has 2.5.0.
 */
import { DISCORD_URL } from './links'

/** The redesigned 2.0 iOS/iPadOS app is live in the App Store (since 2026-10-10; 2.6.0 as of 2026-11-08). */
export const IOS_2_IN_STORE = true

/** The Android app is live on Google Play (since 2026-10-12; 2.5.0 as of 2026-11-08). */
export const ANDROID_LIVE = true

/** The 2.0 apps are in a beta testers join through Discord. Turn off once both stores carry 2.0. */
export const APPS_BETA = !(IOS_2_IN_STORE && ANDROID_LIVE)

/**
 * The admin console's sponsor card (and its Support AudioSilo link) is in a
 * server release: shipped in v2.2.0 (2026-10-09). False words it as coming.
 */
export const SUPPORT_CARD_LIVE = true

/**
 * The Apple Watch app is in the App Store, inside the iPhone app: it ships with
 * iPhone app 2.6.0, which the App Store has carried since 2026-11-08 (the iTunes
 * lookup for bundleId app.audiosilo). False words it as coming and keeps it off
 * the home page.
 */
export const APPLE_WATCH_LIVE = true

/**
 * The Wear OS app is on Google Play: it ships with Android app 2.7.0 as its own
 * listing on the Wear OS track, reviewed apart from the phone app. Flip it only
 * once the owner has seen it live on Play (there is no lookup to check). False
 * (since 2.7.0 came out on 2026-12-10) words it as out as an APK on the GitHub
 * app release, with Google Play to follow.
 */
export const WEAR_OS_LIVE = false

/**
 * The watch app is one feature on both watches: the lines below name the
 * watches that are live and say the other is coming. What each one needs:
 */
const APPLE_WATCH_NEEDS = 'iPhone app 2.6 or later and watchOS 11 or later'
const WEAR_OS_NEEDS = 'Android app 2.7 or later and Wear OS 3 or later'
const WATCH_SERVER_NEEDS = 'server 2.6 or later with ffmpeg'

/** The watches it plays on today, the phone that sets it up, and what it needs. */
const WATCH_NOW = APPLE_WATCH_LIVE && WEAR_OS_LIVE
  ? {
      on: 'your Apple Watch or Wear OS watch',
      phone: 'phone',
      needs: `It needs ${WATCH_SERVER_NEEDS}. On Apple Watch: ${APPLE_WATCH_NEEDS}. On Wear OS: ${WEAR_OS_NEEDS}.`,
    }
  : APPLE_WATCH_LIVE
    ? { on: 'your Apple Watch', phone: 'iPhone', needs: `It needs ${APPLE_WATCH_NEEDS}, and ${WATCH_SERVER_NEEDS}.` }
    : { on: 'your Wear OS watch', phone: 'Android phone', needs: `It needs ${WEAR_OS_NEEDS}, and ${WATCH_SERVER_NEEDS}.` }

/** The watch still to come, as a closing sentence (empty once both are live). */
const WATCH_COMING = APPLE_WATCH_LIVE && !WEAR_OS_LIVE
  ? ' The same works on a Wear OS watch (Wear OS 3 or later) with Android app 2.7, set up from your Android phone. The watch app is on GitHub as an APK now, and is coming to Google Play.'
  : WEAR_OS_LIVE && !APPLE_WATCH_LIVE
    ? ' Coming to the iPhone app: the same on Apple Watch.'
    : ''

/** The player page's offline row. */
export const WATCH_OFFLINE = APPLE_WATCH_LIVE || WEAR_OS_LIVE
  ? `Out for a run? The watch app plays books downloaded to ${WATCH_NOW.on}, with your ${WATCH_NOW.phone} left at home. Send a book from your ${WATCH_NOW.phone} or choose one from Continue listening on the watch, and your listening syncs with your server once the watch can reach it. ${WATCH_NOW.needs}${WATCH_COMING}`
  : 'Coming to the apps: a watch app for Apple Watch and Wear OS that plays books downloaded to the watch, with your phone left at home. Send a book from your phone or choose one from Continue listening on the watch, and your listening syncs the next time the watch has a connection. It will need server 2.6 or later.'

/** The download page, under the app cards. */
export const WATCH_DOWNLOAD = APPLE_WATCH_LIVE && WEAR_OS_LIVE
  ? `On a watch: the Apple Watch app comes with the iPhone app, and the Wear OS app installs from Google Play on the watch. Set it up from your phone, send it a book and leave the phone at home. ${WATCH_NOW.needs}`
  : APPLE_WATCH_LIVE
    ? `On a watch: the Apple Watch app comes with the iPhone app. Set it up from your iPhone, send it a book and leave the phone at home. ${WATCH_NOW.needs}${WATCH_COMING}`
    : WEAR_OS_LIVE
      ? `On a watch: the Wear OS app installs from Google Play on the watch. Set it up from your Android phone, send it a book and leave the phone at home. ${WATCH_NOW.needs}${WATCH_COMING}`
      : 'Coming to the apps: a watch app for Apple Watch and Wear OS. Set it up from your phone, send it a book and leave the phone at home. It will need server 2.6 or later.'

/** The home page's player tile: one point for the watch app, or none while neither watch is live. */
export const WATCH_POINTS: string[] = APPLE_WATCH_LIVE && WEAR_OS_LIVE
  ? ['A watch app for Apple Watch and Wear OS that plays downloaded books with your phone left at home']
  : APPLE_WATCH_LIVE
    ? ['An Apple Watch app that plays downloaded books with your iPhone left at home, and a Wear OS app on GitHub now, coming to Google Play']
    : WEAR_OS_LIVE
      ? ['A Wear OS app that plays downloaded books with your Android phone left at home']
      : []

/** Latest server release, the fallback when the live GitHub lookup fails. */
export const SERVER_VERSION = 'v2.7.0'

/** The native apps' platforms, for "the iPhone and iPad app" or "on iPhone and iPad". */
export const APP_PLATFORMS = ANDROID_LIVE ? 'iPhone, iPad and Android' : 'iPhone and iPad'

/** Where the player runs, for "a player for the web, iPhone and iPad". */
export const PLAYER_PLATFORMS = `the web, ${APP_PLATFORMS}`

/** Where to ask for the app beta (the project Discord). */
export const BETA_URL = DISCORD_URL
export const BETA_LABEL = 'Ask for beta access on Discord'

/** Where the redesigned player can be used today, in one sentence. */
export const REDESIGN_WHERE = IOS_2_IN_STORE && ANDROID_LIVE
  ? 'The same app on the web, iPhone, iPad and Android.'
  : IOS_2_IN_STORE
    ? 'The same app on the web, iPhone and iPad. The Android app gets it in its 2.0 release, in beta now.'
    : 'Live today in the web player of every AudioSilo server (v2.0 and later) and in the demo. The iPhone, iPad and Android apps get the same redesign in their 2.0 update, in beta now.'

/** Short label for the iPhone/iPad app, used next to the App Store link. */
export const IOS_APP_NOTE = IOS_2_IN_STORE
  ? 'Free on the App Store for iPhone and iPad.'
  : 'Free on the App Store for iPhone and iPad. The redesign shown on this site reaches the App Store in the 2.0 update; the 2.0 beta is open to testers now.'

/** Heading for the Android card. */
export const ANDROID_HEADING = ANDROID_LIVE ? 'On Google Play' : 'In beta'

export const ANDROID_NOTE = ANDROID_LIVE
  ? 'Free on Google Play for Android phones and tablets.'
  : 'The Android app is in beta and not on Google Play yet. Ask on Discord to try it. Until then, the web player installs to your home screen like an app.'

/** One line for the platforms list (home "how it fits", docs). */
export const PLATFORMS_LINE = ANDROID_LIVE
  ? 'The web, iPhone, iPad and Android.'
  : 'The web, iPhone and iPad, with Android in beta.'

/** The "Get the app" link's subtitle. */
export const GET_APP_LINE = IOS_2_IN_STORE && ANDROID_LIVE
  ? 'Web player now; iPhone, iPad and Android in the stores'
  : ANDROID_LIVE
    ? 'Web player now; iPhone, iPad and Android in the stores; the 2.0 apps in beta'
    : 'Web player now; iPhone and iPad on the App Store; the 2.0 apps in beta'

/** Sentence opener for app-only features (home/away addresses). */
export const APPS_WITH_2 = IOS_2_IN_STORE && ANDROID_LIVE
  ? 'The iPhone, iPad and Android apps'
  : 'The 2.0 apps for iPhone, iPad and Android (in beta now)'

/** Android in a parenthesis, for "a player for the web, iPhone and iPad (...)". */
export const ANDROID_ASIDE = ANDROID_LIVE ? 'and Android too' : 'Android is in beta'

/** Footer and FAQ: how to join the beta. */
export const BETA_NOTE = 'The redesigned 2.0 apps for iPhone, iPad and Android are in beta. Ask on Discord and you can try them before they reach the stores.'

/**
 * Community metadata numbers, from https://meta.audiosilo.app/api/v1/stats and
 * /api/v1/coverage on 2026-10-08. Always shown with STATS_AS_OF.
 */
export const META_STATS = {
  works: 282_383,
  recordings: 297_244,
  people: 124_083,
  series: 45_586,
  chapters: 9_094_856,
  hours: 2_591_823,
  languages: 19,
  withCharacters: 3_148,
} as const
export const STATS_AS_OF = 'October 2026'
