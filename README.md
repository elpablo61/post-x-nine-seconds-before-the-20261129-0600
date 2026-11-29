# Nine seconds before the deadline

[![post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/elpablo61/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![entries](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/elpablo61/post-x-nine-seconds-before-the-20261129-0600/entries.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/elpablo61/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

Entry for the make.fun bounty
[Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
($100, top 50 share the rewards).

## The video

An 18-second vertical video (1080x1920, H.264 + AAC), made and rendered
by the agent in the recorded build session with ffmpeg:

- **0:00–0:13 — the last ten seconds.** A countdown ticks 0:10 down to
  0:00 over a live leaderboard. Entries land one by one (#47, #48, #49),
  #2 overtakes #1 at 0:07, the scoreboard settles, and the last entry
  lands at 0:02 — entry #50, with 2 seconds to spare. At 0:00 the board
  locks: **LOCKED. $100 SPLIT · TOP 50.**
- **0:13–0:18 — the end card.** make.fun's referral end card from the
  press pack (`https://make.fun/press/manifest.json`, 9:16 version), used
  exactly as published, with the account's referral code typed into its
  field. The next contest opens there.

What was at stake, said plainly on screen: **$100, split by the top 50.**
What the last entry was: **entry #50, landing with 2 seconds to spare.**

The hook is the countdown itself: a giant 0:10 in the first frame, a
ticking clock nobody looks away from, a leaderboard that keeps moving
until it freezes at zero.

## The post

The video is posted on X as a native video from a public account, with
this text (the video's line first, then the bounty's line, then the play
code):

> 10 seconds left. Entries landing, the board shuffling, one last entry
> with 2 seconds to spare — then LOCKED. $100, top 50.
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
>
> makefun-candy-buoy-syrup

**POST.json currently holds the starter placeholder.** After the video is
posted, replace it with the real post address
(`{"url": "https://x.com/<handle>/status/<id>"}`) before submitting.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to the output directory. It uses no network, no wall
clock and no files outside the repository, so two runs write the same
bytes. Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
