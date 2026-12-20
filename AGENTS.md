# Musik Values contributor guide

The website and its content use English and Times New Roman. Keep original titles, names and diacritics. User artwork stays private. Do not copy, upload or train on personal artwork. Keep publication separate from local development until the user supplies the target GitHub account and authorizes deployment.

## Parallel work

Use one agent per independent task when the runtime supports it. Start with `pnpm tasks:romania` for Romanian catalog work. The report lists each scene, artist catalogs that still need checks, credits awaiting review, and links to the sources. The lead assigns a file owner to each active task. Queue remaining tasks as slots become available.

| Task | Owner's files | Deliverable |
| --- | --- | --- |
| Discover Romanian tekno producers | `src/data/romania-producers.json`, `src/data/romania-tekno-expansion.json` | Verify each artist’s connection to the scene and share public profile handles with the archive agent |
| Check shared label releases | `src/data/romania-labels.json` | Verify the track artist, guests and remixers individually, using the release notes and the artist profile |
| Check SoundCloud discographies | `scripts/romania-soundcloud*.ts`, `src/data/romania-soundcloud*.json`, matching tests | Direct recordings, credits, upload dates, visible omissions |
| Research a different scene | `src/data/romania-scenes-expansion.json` or one agreed scene-specific file per parallel agent | Verified artists, playable direct links, genre IDs, dates and sources |
| Check Bandcamp and integrate | `scripts/romania-{archive,discography,bandcamp}.ts`, Bandcamp data, shared libraries and pages | Resolve aliases, fill older releases, test, rebuild reports and reconcile overlapping credits |
| Verify the final result | Read only unless assigned a fix | Check filters, newest and oldest dates, links, duplicate credits and failures. Give the lead specific URLs for any issues |

If two agents need the same data file, the lead should integrate separate handoffs. Keep one public metadata collector active per service. On HTTP 403 or 429 stop that service's requests and retain the saved results. Work on other services and offline tasks while a source is unavailable.

Use the scene key in each report link to scope a task. For example, `node scripts/romania-discography.ts --only=jazz --albums-first --limit=40` checks the next public jazz pages. Add `--labels` for a separate review of shared credits. The lead imports artist metadata with `node scripts/romania-archive.ts`. Label pages remain in the temporary cache until a contributor verifies specific tracks.

## Evidence and integration

- Confirm the artist and the local scene connection separately. Include visiting collaborators in the credits, and identify the nature of the connection. A lineup alone does not establish nationality or hometown.
- Link directly to a specific track, performance or set on Bandcamp, SoundCloud or YouTube. Keep searches, profiles and album links out of the playback field. Store public image URLs only. Do not download music.
- Verify the original release day when published. Mark an upload day as `upload`. Keep distinct remixes, alternate takes and live versions. Treat reposts and equivalent credits as duplicates.
- Confirm that every new source is read by the site and the appropriate collector. Check the per-artist report before calling any discography complete. Report blocked, uncredited or unplayable entries.
- Run `pnpm listening`, `pnpm tasks:romania`, `pnpm test`, `pnpm check` and `pnpm build` after merging. Test artist deep links and filters in the local preview. Only the lead should write generated reports or run the final build while agents share this workspace.
