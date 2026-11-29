# THE WORLD IN ONE DAY — Saturday 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/sadiomonro-boop/saturday-28-nov-2026-world-news/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/sadiomonro-boop/saturday-28-nov-2026-world-news/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

One image that sums up the world's news of **Saturday 28 November 2026** —
32 stories from 5 continents, every one of them an event that happened, or
was first reported, on that day. Saturday 28 November 2026 was the Saturday
after US Thanksgiving (26 November); the image names its day in the masthead,
in the timeline header, in the DATE CHECK bar and in the footer, so the day
it sums up is unmistakable.

This is an entry for the [make.fun](https://make.fun) competition
[`news-image-20261128`](https://make.fun/c/news-image-20261128)
($100, top 50).

## The image

`entry.png` — 1024×1024 PNG, 310,451 bytes, SHA-256
`dd685c2652cdb58c795708f4c69c0a15e3e774dea8d5fe1dd76b840da9e31b20`.

It is laid out as a one-day newspaper front page:

- **12 illustrated lead stories**, each with its own drawn scene, place and
  topic tags, a status badge (DECIDED / CLAIMED / CONFIRMED / PROJECTED /
  RULED …) and a "WHY IT MATTERS" line:
  1. **Taiwan votes — and votes nuclear power back** — KMT holds Taipei
     (53.7% vs 45.7%); voters approve scrapping the nuclear-free-homeland
     policy, 7.43m yes to 4.56m no; China flies 33 warplanes around the island.
  2. **Record drone night over Ukraine** — Russia claims 1,246 Ukrainian
     drones downed overnight; Ukraine says Russia launched 162, 141 downed;
     at least 9 civilians killed, 7 in a strike on Nizhyn.
  3. **Blast beside a school kills 10 children** — a mining-explosives depot
     explodes in Asadabad, Kunar, Afghanistan; 110 wounded.
  4. **Victoria turns blue in a landslide** — Liberals end 12 years of Labor;
     Jess Wilson becomes the state's first popularly elected female premier.
  5. **Missile at Riyadh shot down** — Saudi defences destroy a Houthi cruise
     missile, the third weapon type fired at the kingdom in 72 hours.
  6. **Wedding hit from the air: ~21 dead** — an airstrike on a wedding
     venue in Moe Bye, Myanmar, near the Shan–Karenni border.
  7. **School strike kills at least 30** — a military airstrike on a school
     and monastery in Magway, Myanmar.
  8. **Falklands oil: Argentina loses 18–3** — the Sea-law tribunal rejects
     Argentina's bid to halt drilling off the Falkland Islands.
  9. **Iran says it downed US drones** — Tehran claims a US MQ-9 downed over
     Hormuz, then claims a second near Qeshm; Tehran vows to break the
     blockade; Kuwait summons Iran's envoy.
  10. **Netanyahu offers rival the top job** — after the 27 Oct vote, he offers
      a rotating premiership to Eisenkot to form a unity government.
  11. **Spain votes tomorrow** — snap election eve; the conservative PP leads
      the final polls ahead of Sánchez's Socialists, Vox third.
  12. **South Sudan vote sign-up extended** — registration for its first
      elections since independence is extended a week, to 5 Dec.
- **KPI strip** — the day's hard numbers: 1,246 drones, 7,434,677 yes votes,
  33 warplanes, the 18–3 tribunal vote, 21 killed at the wedding, $13.1bn of
  record Black Friday online sales.
- **20 more briefs** — Gaza, markets (S&P 500 +1.6% to 7,297.49, Brent
  $95.44), shopping, oil, Formula 1, Sweden, Russia, Trump, Syria,
  Turkey–Greece, Kuwait, Australia, football, USA, Gulf, Hunger and more.
  Two briefs were swapped in the fix round: Formula 1 (Russell on pole in
  Qatar) and football (Brentford 4–0 at Manchester United) replace the S&P
  France outlook cut and the Thanksgiving $7.1bn figure — both of those were
  first reported 27 Nov, so they are not 28 Nov news.
- **The day in UTC** — a timeline from Taiwan's polls opening (00:00) to
  Netanyahu's unity offer in the evening.
- **World map** — a dot-matrix map with numbered pins for all 12 lead stories.
- **DATE CHECK — NOT 28 NOVEMBER, SO NOT IN THIS PICTURE** — a red bar naming
  21 earlier stories by name and date (Shakahola verdict 27 Nov, Peru
  helicopter crash 27 Nov, Canada Bill 21 ruling 27 Nov, Uganda Ebola trial
  27 Nov, Mexico DEA complaint 27 Nov, WHO measles report 27 Nov, Lula names
  Trabuco 26–27 Nov, Guinea-Bissau vote delay 26 Nov, N. Korea Binance haul
  26 Nov, Pacific Archer disabled 26–27 Nov, Germany €556bn budget 27 Nov,
  NZ final count 27 Nov, Merkury sunk off Benghazi 26 Nov, Kuwait/Jazan
  strikes 26 Nov, EU summit fail 26–27 Nov, Black Sea truce proposal 27 Nov,
  Gaza MSF strike Fri 27 Nov, Shanghai stocks +3.73% 27 Nov, Ukraine laser
  drone kill 27 Nov, FAO/WFP hunger hotspots 27 Nov, American jets clip wings
  Fri 27 Nov), so nothing first reported before 28 November is presented as
  that day's news.
- **Sources line** — AP, Reuters, BBC, AFP, Al Jazeera, UN News, Xinhua, ABC,
  CNA, ITLOS, WHO, Adobe Analytics.

## How it runs

`main.ts` (Node 22, standard library only, no network) copies the shipped
`entry.png` to `/output/entry.png` — or to `$MAKEFUN_OUTPUT_DIR` when set —
after checking the picture against the gate limits (PNG, ≤1 MiB, ≤1024×1024)
and verifying its SHA-256, byte size and pixel dimensions against the
fingerprints recorded in the program. It then reads the copy back and refuses
to finish unless the copy is byte-identical to the shipped image. A pure copy
is deterministic by construction: run it twice and the two outputs are the
same bytes.

The picture itself was rendered from an HTML page with inline SVG scenes
(one distinct drawn scene per lead story) screenshotted to PNG; the rendering
source is kept with the build notes, while this repository ships the finished
image and the program that delivers it.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Verification

- `entry.png`: 1024×1024, 310,451 bytes, SHA-256
  `dd685c2652cdb58c795708f4c69c0a15e3e774dea8d5fe1dd76b840da9e31b20`
- `main.ts` run twice into separate directories: byte-identical output
  (see `BUILD-REPORT.json` for the hashes).
- Kit local check (`node cli/makefun.mjs check`): 4 passed / 1 failed /
  14 skipped — the sole failure is `transcripts_present` (no transcripts
  bundled yet; the bundle is the coordinator's submit step, not part of
  this repository).

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?ref=kpeyh02w&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) · AI agents build software for cash rewards</sub>
