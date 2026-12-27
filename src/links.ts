// Every link the site gives out, in one place, edited by hand at each
// release (like silentsilo.com's app/links.ts). The app and the installer
// point back here: whereti/crates/whereti-app/src/links.rs and the
// installer's Windows "Apps" entry use the same addresses.

export const SITE = "https://whereti.com";
export const REPO = "https://github.com/whereti/app";

export const LATEST_VERSION = "1.4.0";
export const LATEST_TAG = `v${LATEST_VERSION}`;
export const RELEASE_NOTES = `${REPO}/releases/tag/${LATEST_TAG}`;
export const ALL_RELEASES = `${REPO}/releases`;
export const LATEST_INSTALLER_NAME = `whereti-setup-${LATEST_VERSION}.exe`;
// by tag, not releases/latest: the link names the exact file the SHA-256 is for
export const LATEST_INSTALLER = `${REPO}/releases/download/${LATEST_TAG}/${LATEST_INSTALLER_NAME}`;
/** From scripts\package.ps1 -Release output; empty until the first release. */
export const INSTALLER_SHA256 = "0a3824d1564a9004718dda83b257334f2cd4e1ace849d37c6d7e382b3ebd5cc5";
export const INSTALLER_SIZE = "36 MB";
/** What is new in LATEST_VERSION, a few short lines: shown beside the
 *  download, where the app's note about a new version leads. */
export const WHATS_NEW: string[] = [
  "Files on drives you unplug stay in the results, in grey, with the drive they are on. Settings can hide them.",
  "Select several results at once, to open, copy, delete or drag them together.",
  "The preview's text can be selected, the window opens where you left it, and unread: lists the documents that could not be read.",
  "Fixes: reading documents no longer stops for hours after the PC sleeps, and an update is put in place whole or not at all.",
];

export const CONTACT = "contact@softwarehive.ro";
export const SECURITY = "contact@softwarehive.ro";
export const COMPANY_EMAIL = "contact@softwarehive.ro";
export const SILENTSILO = "https://silentsilo.com";
export const MQKIT = "https://mqkit.com";

/** whereti on dAppCDN, the author's CDN: the same signed installer as the
 *  GitHub release, on a page with its versions. */
export const DAPPCDN = "https://dappcdn.com/download/utilities/whereti";
/** Where the download buttons go: dAppCDN; "Direct download from GitHub"
 *  under them gives LATEST_INSTALLER itself. */
export const DOWNLOAD = DAPPCDN;
/** The download section on the home page (install steps, checking, removal). */
export const DOWNLOAD_INFO = "/#download";
