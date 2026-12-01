# Meteor Dodge — the agent builds a game from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/melatim80186/makefun-post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/melatim80186/makefun-post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the make.fun bounty **"The agent builds a game from one prompt"**
($100 USDC pool, top 50 share it). The entry is a post on X carrying a short
video: one prompt, an AI agent building a tiny browser game from it while you
watch, and the finished game running — ending on make.fun's referral end card.

- Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
- Video: [`video.mp4`](video.mp4) — 1920×1080, 38 seconds
- Game: [`game.html`](game.html) — open it in any browser and play

## The game: Meteor Dodge

One screen, one ship, falling meteors. Steer with the arrow keys or the
mouse, dodge as long as you can. The score ticks up the longer you survive
(+5 for every meteor that slips past), you have 3 lives, a hit costs one
life and flashes the screen, and losing the third ends the run with a
GAME OVER screen and a best score. It is a single self-contained HTML file
with no network dependencies — the whole game the prompt asked for.

## The video, and why it is cut this way

The brief is a 24-hour views contest on a phone feed, so the video is built
to survive the first two seconds and to prove the result is real:

- **The hook (0–6 s):** giant text — "ONE PROMPT. ONE GAME. WATCH IT GET
  BUILT." — then the prompt itself, typed out on screen word by word.
  A viewer who reads the prompt knows exactly what to expect, and the
  typing gives the eye something to follow instead of a static title card.
- **The agent working (6–18 s):** an editor pane with the real code of
  `game.html` appearing line by line, above a terminal running the real
  commands of this session (`node capture.js`, `node capture-title.js`)
  with their real output. No stock footage, no fake terminal — what you
  see is what the agent actually did, so the "watch it get built" claim
  is verifiable in the transcripts.
- **The finished game (18–33 s):** the real title screen, then real
  gameplay captured from a headless browser — the ship dodging, the score
  climbing, the hearts in the corner. A lower-third reads "IT WORKS — PLAY
  IT IN YOUR BROWSER" because the payoff of the whole clip is that the
  game is real and playable, not a mock-up.
- **The end card (33 s–end):** make.fun's referral end card from its press
  pack, used exactly as supplied, laid over the last seconds with the
  referral code `zkqrkpbx` typed into its field
  (https://make.fun/r/zkqrkpbx).

Pacing: three beats, each under a dozen seconds, no shot held long enough
to scroll past. Total length ~35 seconds, well inside X's 140-second limit
for an account without a subscription.

## The post

Post `video.mp4` natively on X from a public account with this text:

> I gave my AI agent one prompt — "build me a tiny browser game" — and watched it build Meteor Dodge. It actually works.
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
>
> makefun-journal-moonbeam-satin

## This repository

- `main.ts` — the entrypoint (Node 22, standard library only). It copies
  `POST.json` from the repository root into `$MAKEFUN_OUTPUT_DIR`, byte
  for byte. Nothing else.
- `game.html` — the game, written fresh in the session that made the video.
- `video.mp4` — the rendered video, made and rendered in the same session.
- `POST.json` — **not here yet.** It is added by the follow-up run, after
  the video is posted on X, as `{"url": "https://x.com/<handle>/status/<id>"}`.

## How it was verified

- The game was loaded in a real headless browser (Playwright + Chromium)
  and played by an autopilot: score, lives, meteors and the game-over state
  were all captured as real frames, not mocked up.
- The video was watched back frame by frame in three review rounds; the
  second round moved the gameplay cut later (denser action from the first
  frame) and the caption to the top so it never covers the ship, and the
  third lengthened the end card's hold so the referral code stays legible
  for over two seconds.
- `main.ts` was tested with a temporary `POST.json` in a scratch folder:
  the copy is byte-exact and identical across two runs. The scratch file
  was deleted; no `POST.json` is committed until the video is posted.

## License

MIT — see `LICENSE`.
