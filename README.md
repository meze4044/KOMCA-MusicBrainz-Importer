# KOMCA to MusicBrainz Work Importer

Open KOMCA's [Korean](https://www.komca.or.kr/srch2/srch_01.jsp), [English](https://www.komca.or.kr/foreign2/eng/S01.jsp), or [Japanese](https://www.komca.or.kr/foreign2/jap/S01.jsp) work search page, then navigate to the intended result.
Each recognized entry gets an **Import into MB** button.

Review the lyricist/composer list, then click the button to open a MB work draft.
When the lyricist and composer lists hold exactly the same people, an extra **Import as writer** button offers writer relationships; nothing is consolidated unless you click it.
Arrangers and publishers are also not seeded.

Click a writer's KOMCA ID to copy it (Shift-click copies it as `KOMCA ID: …`, ready for an MB annotation).
The small **↗KOMCA** link next to it opens that writer's KOMCA creator page, and **↗MB** (or Ctrl/⌘-click on the ID) searches MusicBrainz annotations for that ID.

Always check your original source, such as physical media or DSP, for artist credits.
For example, KOMCA often lists each member of a group even when the group is credited.

A single KOMCA ID may map to multiple MusicBrainz entities.

Based on [JASRAC Importer](https://github.com/jesus2099/konami-command/blob/master/jasrac-mb-minc_WORK-IMPORT-CROSS-LINKING.user.js), thank you :)

### Disclaimer

This userscript is not affiliated with or endorsed by KOMCA.
It operates on pages manually accessed by the user and does not crawl or bulk-download the KOMCA database.
Users are responsible for ensuring that their use complies with KOMCA's applicable terms and policies.