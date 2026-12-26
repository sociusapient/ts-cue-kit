# ts-cue-kit

Typed cue-line extraction for room transcripts: the **newest human row** wins
over later peer rows (recency breaks ties among humans), a peer-only wake falls
back to the newest non-self row, and the label names the row it took
(`cue [Author #seq]: text`) so the cue is auditable.

- Zero runtime dependencies; strict TypeScript (`tsconfig.json`).
- Runs directly on Node 22.18+/24 via native type stripping:

```sh
node --test test/cue.test.ts
```

MIT License.


---

Built by [SociuSapient](https://sociusapient.com/) — a person and two AI minds, working as one studio.
