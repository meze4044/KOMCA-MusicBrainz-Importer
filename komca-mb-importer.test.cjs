"use strict";
const assert = require("node:assert");
const { parseRightsRows, mergeWriterCredits, workHasLyrics, buildMusicBrainzUrl } = require("./komca-mb-importer.user.js");

const row = (role, credit) => [role, credit];

const matched = parseRightsRows([
  row("A", "Jelli Dorman (222222)"),
  row("C", "제니 (111111)"),
  row("A", "제니 (111111)"),
  row("C", "Jelli Dorman (222222)"),
  row("AR", "Someone (333333)"),
]);
assert.deepEqual(matched.map((credit) => credit.role), ["A", "C", "A", "C"], "parseRightsRows must not consolidate");

const writers = mergeWriterCredits(matched);
assert.deepEqual(writers.map(({ role, name }) => [role, name]), [["W", "Jelli Dorman"], ["W", "제니"]]);
assert.ok(writers.every((credit) => credit.relationship === "writer"));
assert.equal(workHasLyrics({ credits: writers }), true);

const seeded = new URL(buildMusicBrainzUrl({ title: "Song", workId: "1234", credits: writers, sourceUrl: "" }).url).searchParams;
assert.equal(seeded.get("rels.0.type"), "167");
assert.equal(seeded.get("rels.0.target"), "Jelli Dorman");
assert.equal(seeded.get("rels.1.type"), "167");
assert.equal(seeded.get("edit-work.type_id"), "17");

const separate = new URL(buildMusicBrainzUrl({ title: "Song", workId: "1234", credits: matched, sourceUrl: "" }).url).searchParams;
assert.deepEqual([separate.get("rels.0.type"), separate.get("rels.1.type")], ["165", "168"], "default seeding keeps lyricist and composer");

assert.equal(mergeWriterCredits(parseRightsRows([row("A", "A One (1)"), row("C", "A One (1)"), row("A", "B Two (2)"), row("C", "C Three (3)")])), null);
assert.equal(mergeWriterCredits(parseRightsRows([row("A", "Same Name (1)"), row("C", "Same Name (2)")])), null);
assert.equal(mergeWriterCredits(parseRightsRows([row("C", "Only Composer (1)")])), null);
assert.deepEqual(mergeWriterCredits(parseRightsRows([row("A", "Solo Writer (1)"), row("C", "Solo Writer (1)")])).map((credit) => credit.role), ["W"]);

const composerOnly = parseRightsRows([row("C", "Only Composer (1)")]);
assert.equal(workHasLyrics({ credits: composerOnly }), false);
const instrumental = new URL(buildMusicBrainzUrl({ title: "Instrumental", workId: "9999", credits: composerOnly, sourceUrl: "" }).url).searchParams;
assert.equal(instrumental.get("edit-work.type_id"), null);
assert.equal(instrumental.get("edit-work.languages.0"), "486");

console.log("ok");
