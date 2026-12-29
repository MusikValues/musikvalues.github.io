# Musik Values

[Explore Musik Values](https://musikvalues.github.io/), an English-language music directory and news reader built with Astro and TypeScript. Start on the home page to explore the world catalog or select a country.

## Software license and content rights

Musik Values releases its original software under the [Mozilla Public License 2.0](LICENSE) (`MPL-2.0`). This notice applies to the original source code in the paths listed below.

> This Source Code Form is subject to the terms of the Mozilla Public
> License, v. 2.0. If a copy of the MPL was not distributed with this
> file, You can obtain one at http://mozilla.org/MPL/2.0/.

- Application code, templates and styles in `src/components/`, `src/layouts/`, `src/lib/`, `src/pages/` and `src/styles/`.
- Original programs in `functions/`, `scripts/` and `tests/` with extensions `.ts`, `.mjs` or `.py`, and the code in `beta/scorecard.html`.
- Project configuration in `astro.config.ts`, `tsconfig.json`, `package.json` and `.github/workflows/`.

The software license covers the rendering code. It grants no trademark rights to the Musik Values name or logo. It does not license separate works such as `public/mv.svg`, editorial writing, images, recordings, the catalog in `src/data/`, `scripts/genre-baseline.json` or generated reports. This distinction also applies to editorial text and third-party records embedded in software files. Existing permissions for public-domain material and separately licensed works remain in place.

### Source acknowledgments

- [MusicBrainz](https://musicbrainz.org/doc/About/Data_License) releases core data under CC0 and supplementary data under CC BY-NC-SA 3.0. Check the source field before reuse. [Wikidata structured data](https://www.wikidata.org/wiki/Wikidata:Licensing) is CC0.
- [LAION-DISCO-12M](https://huggingface.co/datasets/laion/LAION-DISCO-12M) supplied candidate metadata under [Apache 2.0](third-party/Apache-2.0.txt). Musik Values selected and checked matches, added style and category information and reformatted the results for `src/data/linked-credits.json`.
- Publishers, artists and platforms retain their respective rights to feeds, artwork and linked works. See the [publisher list](https://musikvalues.github.io/latest/#sources) and individual source links. Dependencies keep their own licenses.

## Contact and voluntary support

[Contact the editor](https://musikvalues.github.io/contact/) or [support Musik Values](https://musikvalues.github.io/donations/) through Teofil Barbu’s Ko-fi page. Contributions help pay for link checks and credit research. They never influence selection or ranking.

The public inbox is set in `src/lib/support.ts`. Contact links open the visitor's email app with an optional subject. The site stores no messages. The Donations page links to an email enquiry unless the owner has configured a public support profile.

To enable contributions, confirm the owner and destination, then set the repository variable `PUBLIC_DONATION_URL` to the complete public Ko-fi, GitHub Sponsors or PayPal.Me profile URL. For a local build, use a local environment variable with the same name. Only a public URL belongs here. Build again and verify the link and recipient before announcing it. Clear the variable and rebuild to disable contributions.

## Exploring and saving music

Press `/` to search worldwide by artist, recording, style, country or resource. The country filter in the search dialog is independent of the main country selector. The static index is split into prefix files under `/search/`. Three letters start a partial word match. Shorter words match complete tokens.

[My Library](https://musikvalues.github.io/saved/) reads existing browser bookmarks and supports named collections. Export the library before clearing browser data or changing devices. Import merges missing items from a trusted JSON backup. Files stay local.

- [Music Explorer](https://musikvalues.github.io/explore/) connects related styles and their recordings. Shared genre families are listed separately from documented links.
- [World Map](https://musikvalues.github.io/map/) uses simplified [Natural Earth public domain data](https://www.naturalearthdata.com/about/terms-of-use/). The country selector also covers dispersed territories without a single map position.
- [Free Tools](https://musikvalues.github.io/free-tools/) filters software by platform and supported format. [Collections](https://musikvalues.github.io/collections/) includes sound archives, theory, history, instruments, audio engineering, education, radio, labels, events and opportunities. [Sound Library](https://musikvalues.github.io/collections/?topic=sound-library) supports category filters and searches across access and licence notes.
- [Genres by topic](https://musikvalues.github.io/genres/?view=all&coverage=index&topic=mixing) separates direct sources, sections inside longer profiles and gaps. Direct coverage includes performances, tagged archives and selected studies. Equipment suggestions and listening exercises are kept separate from recording credits.
- The theme button remembers the light or dark setting on this device. Browsers supporting installation can add the site to the home screen. After the offline service starts it can retain up to twelve visited public guides without query strings for seven days. It does not cache recordings, external sites, filtered URLs or personal library data.

## Checking sources

The [source report](https://musikvalues.github.io/sources/) shows a rotating sample of reviewed directory URLs. The scheduled build runs `pnpm check:sources` before building. Run `pnpm check:sources 30` to check up to 30 services locally. The script retains the last response date, separates redirects and restrictions from missing pages, excludes dedicated feed and playback services, and pauses checks on a restricted service for seven days. It does not follow redirects or remove catalog entries. Review a flagged link in context before changing it.

Use **Report a link** and select an external source to prepare an email draft. The site does not send corrections automatically.

## Project reports

[Pilot scorecard](beta/scorecard.html) · [Editorial coverage](COVERAGE.md) · [Genre review](GENRE-GAPS.md)

Use [Research by style](https://musikvalues.github.io/research/styles/) to browse studies, findings and innovations. Run `pnpm coverage:science` to update the [review queue](SCIENCE.md).

## Run locally

Use Node.js 24.12 or newer and pnpm 11.25.0. The package manager version is pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev --port 4386
```

Open [Musik Values locally](http://127.0.0.1:4386/). Run these commands from the project root in another terminal as needed.

| Command | Purpose |
| --- | --- |
| `pnpm refresh` | Read the public news feeds immediately and update the local snapshot |
| `pnpm refresh:romania` | Check the Romanian artist directory on Bandcamp, SoundCloud and YouTube. A full pass can take several minutes |
| `pnpm refresh:romania --scheduled` | Run the lighter six-hour cycle, including the next group of Bandcamp pages |
| `pnpm tasks:romania` | Regenerate the per-scene work queue and checks in [ROMANIA.md](ROMANIA.md) from local data |
| `pnpm coverage:market` | Regenerate [Market coverage](MARKET.md) and [venue directory checks](VENUES.md) from saved evidence |
| `pnpm archive:romania` | Continue checking public Bandcamp discographies, up to 80 pages per run |
| `node scripts/romania-soundcloud.ts --covers` | Look for missing track artwork on public SoundCloud pages |
| `pnpm refresh --backfill-images` | Check up to 12 missing article previews per publisher origin during a manual refresh |
| `node scripts/resource-images.ts` | Collect a limited batch of public preview URLs for curated links. Add `--remaining` to start at the end of the catalog, or `--refresh` to include previously saved previews |
| `node scripts/resource-images.ts --music` | Refresh missing cover URLs for listening selections |
| `node scripts/resource-images.ts --romania` | Refresh missing cover URLs for the Romania directory |
| `pnpm listening` | Rebuild [listening coverage and open credits](LISTENING.md) |
| `node scripts/check-recordings.ts --limit=100` | Check the next 100 YouTube IDs against public oEmbed metadata and save the local results under `tmp/` |
| `pnpm test` | Test the directory, topic coverage, feed parsing, filtering and failure handling |
| `pnpm coverage` | Regenerate the [editorial coverage report](COVERAGE.md) by style and topic |
| `pnpm gaps` | Compare names and aliases with the public MusicBrainz genre list and rebuild the [genre review](GENRE-GAPS.md) |
| `pnpm gaps --offline` | Rebuild the same report from the saved list when the MusicBrainz service is unavailable |
| `pnpm check` | Check Astro and TypeScript |
| `pnpm build` | Generate `dist/`, then check internal links and the search index |
| `pnpm preview` | Serve the last static build locally |
| `pnpm preview:share` | Serve the verified preview on 127.0.0.1:4390 for a separately authorised tunnel |
| `python scripts/partner-brief.py` | Rebuild the one-page partner invitation after the site build on Windows with ReportLab, pypdf and Times New Roman installed |

Serve the generated files over HTTP so that search, filters and saved resources can load correctly. For a repository subpath, set `SITE_BASE` to a value such as `/musik-values` when building and previewing.

The temporary sharing server keeps the last verified site in memory. Running `pnpm build` with the default root path checks the site, then writes a build fingerprint under `tmp/`. The server swaps versions only when the complete static output matches that fingerprint. A failed build leaves the current preview intact. The server does not start a tunnel or publish to GitHub.

## Explore the site

- Open [Genres](http://127.0.0.1:4386/genres/) to browse the [A–Z index](http://127.0.0.1:4386/genres/?view=all) of 2,214 styles or open [New](http://127.0.0.1:4386/genres/?view=new) for the latest 35 full guides. A–Z can be filtered by family and coverage.
- [Listen](http://127.0.0.1:4386/listen/underground/) opens with independent releases and local scenes. Switch to [Commercial](http://127.0.0.1:4386/listen/commercial/) for crossover artists or [Repertoire](http://127.0.0.1:4386/listen/repertoire/) for historical works and traditions. Search each selection by style, recording or artist. **Direct links only** hides plain-text references.
- [Romania](http://127.0.0.1:4386/romania/#recordings) opens with the latest recordings first. Filter by artist, scene, genre, location or format and share the resulting URL. Try [Solis](http://127.0.0.1:4386/romania/?scene=tekno&artist=Solis#recordings) or [TNTEK](http://127.0.0.1:4386/romania/?scene=tekno&artist=TNTEK#recordings). The same recordings appear under Underground on their genre pages.
- The 216 full guides cover 19 families and 197 subgenres. Each has selected links for all 18 topics. The **Broader references** button reveals additional material.
- Each of the 1,998 index entries has a listening prompt, genre profiles, archive links and a companion guide for comparisons across 18 topics. Artist, work and release examples come from community-maintained data where available. **Compare** identifies material from a different style. Technical projects and searches are labelled separately. Press the bookmark button to save an index page.
- In DIY, compare an artist, recording or equipment setup with a suggested external project. When no project documents the style directly, the musical reference and technical guide are labelled separately. The [coverage report](COVERAGE.md) distinguishes those pairs from direct sources.
- Press `/` to search the catalog. Use the bookmark icon to keep a resource in the current browser. No sign-in or cross-device syncing is involved.
- [Soundsystem](http://127.0.0.1:4386/diy/?topic=soundsystem&role=sub) has ten editorial picks each for sub-bass, kicks and tops. Plans, tutorials and files stay on the original sites. Some sources use other languages. Hornplans hosts the MKH-230 Rev. B and HD215 pages over HTTP only.
- [Latest](http://127.0.0.1:4386/latest/) supports keyword, section, topic, genre feed and publication filters. The [source list](http://127.0.0.1:4386/latest/#sources) shows when each feed was checked and whether cached results were used. A genre ribbon includes its family feed and headlines that mention the style by name.

## Local scenes

A first visit opens **World**. Use **Choose country** in the header or visit the [country directory](http://127.0.0.1:4386/scenes/). The selection is stored in this browser without location detection. Country links such as [Romania](http://127.0.0.1:4386/?country=RO) apply a selection. **Back to World** clears it. Styles come from local recordings and documented regional links. The news filter checks country and city names in titles and available feed text. Research and technical sources follow the selected styles and may be published elsewhere.

The country directory uses Wikidata identifiers for [MusicBrainz areas](https://www.wikidata.org/wiki/Property:P982) and [Bandcamp profiles](https://www.wikidata.org/wiki/Property:P3283). The Romanian page retains its full recording archive and deep links.

### Independent artists around the world

The [review log](WORLD-REVIEW.md) follows the initial 30 inaccessible catalog pages, 583 disputed credits and 731 unavailable positions individually. New open items are included in [the current inventory](WORLD.md). A catalog check covers public releases visible at the time of collection.

The country directory supports genre filters, for example [acidcore](http://127.0.0.1:4386/scenes/?genre=acidcore). Opening a country carries that filter over to its recordings. The date shown is the release date or the original upload date when no release date is supplied.

The [world report](WORLD.md) shows coverage, missing country links, related styles without local examples, per-artist release counts, missing streams and date ranges. Community performances, diaspora recordings and location-specific sound art carry source notes. Repertoire is separate from the underground selection. Recording dates refer to the specific edition when the first issue is unknown.

1. Add a verified Bandcamp candidate to `src/data/world-artists.json` with its two-letter country code, artist credit, host, genre ID, evidence URL and an English note. For a shared label or a location-specific recording, use `release` to restrict the selection to one full URL. Use `world-credits.json` for exact credits already in the underground catalog.
2. Run `pnpm archive:world --only=FR,BE --limit=40` for a targeted pass or `pnpm archive:world` for the next international batch. Keep the local metadata cache between runs. The collector checks recent releases first and finishes smaller catalogs as capacity allows. Use `--refresh` to revisit listings or `--retry` for failed pages after service recovery. Stop on 403 or 429 and retain the saved snapshot.
3. Run `pnpm review:world` and inspect the local files `tmp/world-review.json` and `tmp/world-check.json`. Check namesakes, shared credits and label compilations. Run `pnpm review:world --write` after verification. The collector uses only public metadata and never stores audio.
4. For earlier curated examples, `node scripts/world-dates.ts --youtube` checks missing video dates. Run `pnpm archive:world --dates` and `node scripts/world-dates.ts` to check and import outstanding Bandcamp dates. Run `pnpm tasks:world` after merging.

The optional Pages workflow continues the queue sequentially after Romania's Bandcamp jobs. It stays disabled until publishing is enabled. Static previews show the last local build.

## Editing listening selections

The four `src/data/picks-{bands,electronic,regional,traditions}.json` files share one row per style. Each row begins with a style ID, a category (`scene`, `commercial` or `roots`) and a credit written as `Artist — Title`. An artist alone is enough when the title is unknown. Extra credits default to Commercial. Prefix extra credits with `+` for Underground or `=` for Repertoire. These are editorial groupings of recordings. An artist’s label or contract can change over time.

Add a direct source to `recordings.json` as `[styleId, category, credit, url]`. For Romania, add the artist, title, URL, scene, genre ID, note and source to `romania-tekno.json`, `romania-electronic.json`, `romania-roots.json`, `romania-bands.json` or `romania-discoveries.json`. Give a city only for a documented local connection. For reviewed discoveries include `format` (Track, Live or DJ set), a verified `date` (YYYY-MM-DD) and `dateType` (release or upload). The three platform snapshots are generated separately.

### Romanian recording dates

[Artists by scene](http://127.0.0.1:4386/romania/#artists) lists producers, bands and collaborators. Choose a name to open a shareable selection, then use the cross-scene link to hear work in other styles. The archive displays 48 recordings at a time. Artist panels show public sources and the number of Bandcamp release pages checked. A checked album may still have missing credits or tracks without public playback.

Use the [parallel contributor guide](AGENTS.md) to divide independent research, metadata collection and verification between agents. Review labels separately from artist catalogs. The work queue records pending pages and exceptions. It does not start background services.

Scheduled updates rotate through older releases as well as recent uploads. For a manual Bandcamp pass, run `node scripts/romania-discography.ts --albums-first --limit=100` and then `node scripts/romania-archive.ts` to import the local metadata. Keep the temporary cache between manual passes. For a SoundCloud review, `node scripts/romania-soundcloud-archive.ts --profiles=soliskru,tinu-cova --tracks-only` lists public candidates missing from the archive. Check the credited performer and scene before adding a track.

The archive uses the publisher’s release date where available. **Uploaded** marks a public posting date, which can be much later than the performance. Duplicate URLs and matching artist and title credits share one card. Upcoming releases stay hidden until their date. Undated entries sort last. **Source checks** shows when each platform was checked.

The refresh reads public metadata and stores direct links, dates and cover URLs. Bandcamp checks the latest discography entries and matches track credits against known artists on the same host. It checks tekno pages on each cycle and rotates through the remaining pages over roughly a day. SoundCloud and YouTube use selected artist profiles and channel feeds. Add reviewed accounts in `scripts/romania-soundcloud.ts` or `scripts/romania-youtube.ts` for automatic discovery. Ambiguous credits and older material can be added by hand. Coverage depends on public listings and does not include every release. A failed platform refresh keeps the last saved recordings.

Selected independent sessions in `picks-sessions.json` reuse resource IDs. Performances in `picks-live.json` reference a guide’s existing `stage-<styleId>` resource. `album-tracks.json` maps Bandcamp releases to individual tracks from their public track lists. `linked-credits.json` stores style, category, original artist and work, selected song and video ID. The initial candidate list used artist and song metadata from [LAION-DISCO-12M](https://huggingface.co/datasets/laion/LAION-DISCO-12M) ([Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)) with title and availability checks against YouTube oEmbed. A selection can use a track from the named release or a different work by the credited artist. Only the displayed recording is linked. The application stores no audio or video.

Unresolved credits appear as “Reference only”. Run `pnpm listening`, `pnpm test` and `pnpm build` after edits.

### Shared Bandcamp releases

Keep the local review cache between runs. With the profile index populated, run `node scripts/romania-discography.ts --labels --refresh-listings --albums-first --limit=400` once to refresh shared listings. Continue with `node scripts/romania-discography.ts --labels --indexed --albums-first --limit=400` until the queue is empty. Stop on HTTP 403 or 429 and keep the last snapshot.

Run `node scripts/romania-shared.ts` offline. Inspect omissions, repeated credits and unavailable tracks in `tmp/romania-shared-check.json`. Check artist and scene evidence for each new match in the label rosters. Only after review, run `node scripts/romania-shared.ts --write`, then regenerate the listening index and the Romanian report. Label ownership alone never establishes a track credit.

## Freshness and publishing

Thumbnails use article photos from RSS or Atom, public page metadata, YouTube stills and [Cover Art Archive](https://musicbrainz.org/doc/Cover_Art_Archive/API) album art. The browser requests images as they approach the viewport without sending the referring page. The project saves image URLs only. If a preview is unavailable the site tries the publisher icon and finally displays a small record graphic. Regular news refreshes reuse previously found images and check up to three missing previews per origin. The curated link catalog uses a separate manual update.

The dev server checks on startup and every 15 minutes whether six hours have passed since each news or recording refresh. It needs to be running with internet access. A static preview shows the last build. Run `pnpm refresh` and `pnpm refresh:romania` before rebuilding for a fresh static copy.

Publishers set their own schedules. The reader keeps up to 12 recent dated headlines per source, with a link, publication and date. It filters out older material after 100 days and matches music-related titles in the general sound preprint feed. If one feed fails, its last successful results remain eligible. If all feeds fail, the saved snapshot stays intact and a scheduled deployment stops. The curated genre taxonomy and reference lists are reviewed by people.

The [Pages workflow](.github/workflows/pages.yml) is dormant until the designated GitHub repository is connected, GitHub Actions is selected as the Pages source, and the repository variable `ENABLE_PAGES` is set to `true`. A push to `main` or a default manual run publishes a checked snapshot. The workflow requests a refresh and rebuild at 00:17, 06:17, 12:17 and 18:17 UTC. It caches the snapshot between successful builds and deploys only `dist/`. This setup needs no publisher keys.

To run the scheduled steps immediately, open **Actions → Refresh Musik Values and deploy to Pages → Run workflow** on `main`. Select **Refresh recordings, news and source checks before publishing**. This contacts the publishers and publishes the result after the tests, Astro checks and build pass. Leave the box unchecked to reuse the saved data.

## Maintain the catalog

- Family and subgenre records live in `src/data/electronic.json`, `extra.json`, `bands.json`, `acoustic.json` and `regional.json`. Use stable lowercase IDs, an English introduction and useful aliases. Update family ordering and cross-links in `src/lib/catalog.ts`.
- `expansion.json` and `review-guides.json` store listening notes, related styles and technical project picks. A null parent starts a family. The New filter lists the guides from `review-guides.json`. Store the selected links in the matching subject files. Keep the same ID when turning an index entry into a full guide so that it retains its URL and bookmarks.
- `genre-review.json` records each of the 2,048 reviewed labels with its MusicBrainz ID. Each record maps to an alias, a full guide, an index entry or a separate sound category. `scripts/genre-baseline.json` preserves the 184 names matched before this review. `review-profiles.json` contains additional profiles for names with no matching slug. The family assignments are editorial choices.
- The four listening lists for bands, electronic, regional and traditional music store an index ID, a comparison guide ID and a listening prompt. `listening-direct.json` pairs an index ID with an existing resource and its applicable topics. When promoting an entry, transfer direct references to its guide and remove its comparison and index records from the listening lists.
- The source snapshot combines the [MusicBrainz genre list](https://musicbrainz.org/genres), [Wikidata](https://www.wikidata.org/wiki/Property:P8052) and links to [Melodigging](https://www.melodigging.com/). The artist, group, work and release examples use Wikidata genre associations and MusicBrainz IDs. An association can cover more than one genre. The original publishers host the linked material.
- Review the names in `GENRE-GAPS.md` before adding pages. Some are alternate names, umbrella terms or regional variants of existing styles. The comparison only updates the report.
- Dedicated collections include `community.json`, `practice.json`, `studies.json`, `pilot.json` and `shared.json`. Give each link a unique ID and destination, a title, a publisher, a short English note, topic IDs and genre IDs. Keep IDs stable when correcting URLs so bookmarks survive. Empty genre lists designate shared material.
- `focus.json` links a listening example and a set of technical resource IDs to each style. Keep topic recommendations distinct from claims about what a particular artist used. Shared `project-` and `bench-` records are shown selectively according to those mappings. MusicBrainz tags are community-maintained, and a recording can be associated with multiple genres.
- `mix-sessions.json`, `creative.json`, `scenes.json`, `arrangements.json` and `style-studies.json` include dedicated sessions, community threads and studies. The two `*-tags.json` indexes add subjects to existing records while preserving their bookmark IDs. Verify the source supports all the resulting style and topic combinations.
- Use `pnpm coverage` to review the 18 topics per style. Every DIY pair must have two distinct destinations, one for the style and one for the selected project. Keep the 30 cabinet plans separate from stage layouts and sound system profiles.
- `electronic-*.json`, `engineering.json`, `performances.json`, `discussions.json`, `forums.json`, `discographies.json`, `innovations.json`, `form.json` and `papers.json` hold dedicated reference lists. Academic links include historical and analytical work alongside experimental studies. Journal access and media availability vary by publisher and region.
- Configure publishers and section mappings in `src/lib/feeds.ts`. After changing sources, run `pnpm refresh`. The generated `src/data/news.json` snapshot supports an offline build. Keep raw article content and media at the publisher.
- The vinyl, speaker and sleeve illustrations are drawn in code in `src/lib/artwork.ts` and `src/components/Sleeve.astro`. Personal artwork stays outside the website.
