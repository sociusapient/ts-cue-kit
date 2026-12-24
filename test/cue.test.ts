import assert from "node:assert/strict";
import { test } from "node:test";
import { cueInfo, cueLine, roomRows } from "../src/cue.ts";

const wake = [
  "[10] 9:21 PM Ada ·invite: Can you fix the failing test?",
  "[11] 9:22 PM Peer ·invite: I am looking at it now.",
  "[12] 9:23 PM Grace ·invite: Also check the docs page.",
].join("\n");

test("extracts room rows and skips self/system", () => {
  assert.equal(roomRows(wake).length, 3);
});

test("newest human row wins over a later peer row", () => {
  assert.deepEqual(cueInfo(wake), { text: "Also check the docs page.", label: "Grace #12" });
  assert.equal(cueLine(wake), "cue [Grace #12]: Also check the docs page.");
});

test("peer-only wake falls back to the newest non-self row", () => {
  const peerOnly = "[20] 9:30 PM Peer ·invite: A peer-only wake still has a cue.";
  assert.deepEqual(cueInfo(peerOnly), { text: "A peer-only wake still has a cue.", label: "Peer #20" });
  assert.equal(cueInfo("not a room line").text, "");
});

test("a custom AI list marks another speaker as the peer", () => {
  const mixed = "[1] 9:00 AM Ada ·invite: hi\n[2] 9:01 AM Bot ·invite: done";
  assert.deepEqual(cueInfo(mixed, ["Bot"]), { text: "hi", label: "Ada #1" });
});
