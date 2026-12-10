/**
 * Every outbound URL the site links to, in one place. Import these instead of
 * hard-coding a copy in a component. Verified live 2026-10-12.
 */

/** One-click demo entry: provisions a throwaway demo account, signs this
    browser into the web player and shows a QR to continue on a phone. */
export const DEMO_URL = 'https://demo.audiosilo.app/web/demo'

export const DOCS_URL = 'https://docs.audiosilo.app'
/** The Unraid install guide (Community Applications, the LinuxServer.io image). */
export const UNRAID_DOCS_URL = `${DOCS_URL}/users/getting-started/install-unraid`
/** The Docker install guide. */
export const DOCKER_DOCS_URL = `${DOCS_URL}/users/getting-started/quickstart-docker`
/** The Synology install guide (Container Manager, PUID / PGID for a DSM user). */
export const SYNOLOGY_DOCS_URL = `${DOCS_URL}/users/getting-started/install-synology`
/** Troubleshooting: the container can't write to its data or backup folder. */
export const PERMISSIONS_DOCS_URL = `${DOCS_URL}/users/troubleshooting#permission-denied`
/** LinuxServer.io's image repo: lscr.io/linuxserver/audiosilo, the app Unraid's Community Applications lists. */
export const LSIO_REPO_URL = 'https://github.com/linuxserver/docker-audiosilo'
/** Generating characters and recaps with a Bridge (and contributing them). */
export const BRIDGE_GENERATE_DOCS_URL = `${DOCS_URL}/users/admin/generating-characters-and-recaps`
/** The community metadata database (audiosilo-meta). */
export const META_URL = 'https://meta.audiosilo.app'

/** iOS app (live since 2026-10-10; 2.6.0 as of 2026-11-08). */
export const APP_STORE_URL = 'https://apps.apple.com/us/app/audiosilo/id6783431375'
/** Android app (live on Google Play since 2026-10-12; 2.5.0 as of 2026-11-08). */
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=app.audiosilo'
/** The app's latest GitHub release: the releases carry the Android APK from 2.5.0
    (AudioSilo-<version>.apk; 2.5.1 has none), and since 2.7.0 the Wear OS APK beside it
    (AudioSilo-wear-<version>.apk). The asset names are versioned, so link the release page. */
export const APK_RELEASE_URL = 'https://github.com/KodeStar/audiosilo-frontend/releases/latest'
/** Obtainium: installs Android apps from their GitHub releases and offers each update. */
export const OBTAINIUM_URL = 'https://github.com/ImranR98/Obtainium'
/** Installing the APK, keeping it updated with Obtainium, and switching from Google Play. */
export const APK_DOCS_URL = `${DOCS_URL}/users/listening/mobile-apps#android-without-google-play`

export const SPONSORS_URL = 'https://github.com/sponsors/KodeStar'
export const DISCORD_URL = 'https://discord.gg/nFFqRbkRn6'

export const GITHUB_SERVER_URL = 'https://github.com/KodeStar/audiosilo-server'
export const GITHUB_SERVER_RELEASES_URL = `${GITHUB_SERVER_URL}/releases`
/** GitHub API: the server's latest release (VersionBadge reads its tag). */
export const GITHUB_SERVER_LATEST_API = 'https://api.github.com/repos/KodeStar/audiosilo-server/releases/latest'
export const GITHUB_META_URL = 'https://github.com/KodeStar/audiosilo-meta'
