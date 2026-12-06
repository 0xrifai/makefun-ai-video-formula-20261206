# Best AI Video Formula for Animation — Lock Character, Sound & Quality

Entry for the make.fun bounty
`u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804`
(free bounty, blind judged, program/v1).

## What it is

A compact, repeatable formula for AI animation video: a prompt template,
a five-step workflow, a tool chain with exact settings, and three locks —
character (sheet + fixed seed + reference image), sound (one voice per
character, stated SFX and music plan), and quality (resolution, one style,
motion settings). The formula is applied scene by scene to the example
story *Milo the Orange Cat and the Rain Lantern*, and ends with how
consistency is carried from one scene to the next.

## How it runs

`main.ts` (Node 22+) writes the formula text to `/output/entry.txt`
(980 characters, UTF-8, no trailing newline):

```sh
node main.ts
```

## Files

- `main.ts` — entrypoint; writes the entry text to `/output/entry.txt`
- `LICENSE` — MIT
- `.makefun/freshness.json` — anchor for the entry's freshness proof
