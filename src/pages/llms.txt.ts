// /llms.txt (llmstxt.org): what whereti is, in a few lines, and where the
// Markdown copy of each page is (scripts/markdown.mjs writes them).
import {
  SITE, REPO, LATEST_VERSION, DAPPCDN, LATEST_INSTALLER, RELEASE_NOTES, ALL_RELEASES, CONTACT, WHATS_NEW,
} from "../links";

const page = (name: string, path: string, about: string) => `- [${name}](${SITE}${path}index.md): ${about}`;

export function GET() {
  const text = `# whereti

> whereti finds any file on a Windows PC as you type: by its name, by the words inside documents, and photos by the place they were taken or by what they show. It is free and open source (MIT), with no account, no ads and no tracking, and files never leave the PC. Windows 10 and 11, 64-bit. Made by Software Hive S.R.L., Romania.

whereti reads the file table of each drive directly, so every file name on every drive is found in about a millisecond, and new files show up within a second. It also searches inside PDF, Office, e-mail and e-book files, inside ZIP and 7z archives and Outlook .pst files, and photos by place, camera or date. It opens from any app with Ctrl+Shift+Space. It installs nothing by itself: when a new version is out it says so, and it is downloaded from whereti.com.

- Latest version: ${LATEST_VERSION}
- Download: ${DAPPCDN} (the signed installer; also straight from GitHub: ${LATEST_INSTALLER})
- Source code: ${REPO}
- Contact: ${CONTACT}
${WHATS_NEW.length ? `\nNew in ${LATEST_VERSION}:\n${WHATS_NEW.map((l) => `- ${l}`).join("\n")}\n` : ""}
## Pages

${page("Home", "/", "what whereti does, the download, how to install, check, update and remove it")}
${page("Search tips", "/search/", "everything that can be typed in the search box: words, filters, dates, sizes, inside documents, photos, duplicates")}
${page("Questions", "/faq/", "short answers about price, privacy, which files it finds, the shortcut, languages, network folders and removal")}
${page("Privacy", "/privacy/", "what whereti and this site send over the network, and to whom")}
${page("Security", "/security/", "what gets installed, what each part may do, how to check the installer, how to report a problem")}
${page("Who makes this", "/who/", "the company behind whereti, why it exists and how it is paid for")}
${page("Legal notice", "/legal/", "the publisher's company details")}

## Optional

- [Release notes for ${LATEST_VERSION}](${RELEASE_NOTES})
- [All releases](${ALL_RELEASES})
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
