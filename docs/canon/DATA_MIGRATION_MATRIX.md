# Season One Canon Data Migration

## Authority order

1. `CANON_BIBLE_V2.md` defines writer-room truth.
2. `SEASON_ONE_STORY_BIBLE.md` and the eight treatments define dramatic order.
3. `content/canon/season-one.json` is the spoiler-safe public source used by the site.
4. Feature-specific data may add presentation details but must not contradict the public source.

Writer-only revelations must not be added to the public manifest before their `revealAfter` point. Public records label evidence as `verified`, `contested`, or `unknown`; certainty describes the archive record, not the writers' private answer.

## Normalized facts

| Subject | Canon value | Migrated consumers |
| --- | --- | --- |
| Present day | Autumn 2026 | canon manifest, Atlas timeline and rumors |
| Night of Ashes | 14 October 1987 | canon manifest, Atlas timeline/events, archive event |
| Grand Meridian | Construction 1924; opening 1927; condemned since 1987 | canon manifest, Atlas location/timeline, archive location |
| Sarah Holt | Sheriff of Mercy Harbor | Atlas and archive character data |
| Elias Mercer | Grand Meridian caretaker | Atlas character data |
| Season structure | Eight canonical titles and public summaries | canon manifest and Story Atlas loader |

## Content rules

- Page copy should consume episode titles and summaries through `lib/canon.ts` or `lib/story.ts`.
- Dates and roles must not be hard-coded into new components when they exist in the manifest.
- The public site can expose only facts whose reveal point has passed in the current experience.
- New archive entries should link to stable IDs, not display names.
- Historical manifestations remain reports with source certainty; their shared identity is a late-season conclusion.

## Remaining migration work

- Add per-record `source` and `revealAfter` fields to every archive JSON entry.
- Gate archive search results and Atlas layers by the visitor's chosen spoiler level.
- Add runtime schema validation when the content library grows beyond the current hand-authored set.
- Replace remaining generic location IDs such as `harbor-district` with a single map taxonomy after the illustrated map geography is locked.
