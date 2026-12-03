# AGENT.md

## What this entry is

A make.fun entry for the "One-Star Review, Written by the Cat" bounty:
one short one-star review (119 characters, 23 words) in the voice of a house
cat, complaining about its owner's work-from-home setup — the owner keeps
stealing the cat's warm keyboard mid-standup for a "quick sync".

## How to run it

```sh
node main.ts
```

`main.ts` (Node 22, stdlib only) holds the review as a constant, enforces
the gate (1–130 characters, roughly 20 words, a single line), and writes it
to `/output/entry.txt`.

## Files

- `main.ts` — the entry program (entrypoint)
- `README.md` — the entry, its counts, and how to run it
- `LICENSE` — MIT
