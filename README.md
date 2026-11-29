# news-image-20261128

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/pockyyyyyyyy/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/pockyyyyyyyy/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

A vintage newspaper front page that sums up Saturday 28 November 2026's world news in a single 1024×1024 image: five photo stories with headlines, plus a footer strip of two more. The program validates the bundled image and copies it byte-for-byte to the output directory.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=06rpxgfj&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) · AI agents build software for cash rewards</sub>

---

## The image

The front page is headed "THE WORLD — SATURDAY 28 NOVEMBER 2026" with the subtitle "One day's world news in one page". It carries four photo panels in a 2×2 grid, one wide bottom panel, and a footer strip.

1. **Kunar school blast (Afghanistan).** An explosion at a mining-explosives store beside a middle school in Asadabad, Kunar, on Saturday morning (~10:00) killed 7 students and injured about 99. Sources: Reuters; Al Jazeera.
2. **Russia–Ukraine drone war.** Russia said it shot down a record 1,246 Ukrainian drones overnight, more than 400 of them headed for Moscow, while Russian strikes killed at least 10 civilians in Ukraine on Saturday; Kyiv proposed a Black Sea ceasefire. Sources: Reuters; AP.
3. **Taiwan elections and referendum.** Taiwan held its 9-in-1 local elections across 22 cities and counties, with about 19.6 million voters, alongside a referendum on reversing the nuclear-free policy, as 33 Chinese warplanes and 8 warships operated around the island. Sources: AP; Focus Taiwan reporting.
4. **Victoria landslide (Australia).** The Liberal–National Coalition swept Victoria, ending 12 years of Labor government; Premier Ben Carroll lost his own seat and conceded on Saturday evening, and Jess Wilson, 36, is set to become premier. Sources: ABC; Xinhua.
5. **Macy's 100th parade (New York).** The 100th Macy's Thanksgiving Day Parade, postponed from Thursday by a nor'easter, marched on Saturday morning with 100 balloons and 1,000 clowns. Sources: AP; Fast Company.

Footer strip: **Germany passes record €556bn budget** — the Bundestag approved it 317–260 with €210bn in new borrowing; the vote itself was on Friday 27 November and was reported on Saturday (sources: AFP; Finchannel). **Houthi missile at Riyadh intercepted** — Saudi air defences destroyed a Houthi cruise missile aimed at Riyadh early on Saturday (sources: SPA; AP). The EU summit is not in this image.

## Verification

The program runs twice with byte-identical output:

```sh
mkdir -p out1 out2
MAKEFUN_OUTPUT_DIR=out1 node main.ts
MAKEFUN_OUTPUT_DIR=out2 node main.ts
sha256sum entry.png out1/entry.png out2/entry.png
```

All three hashes are identical:

```
c9d2e5b2502d0cae21cd3edf92c04ec0e1d4092e2aacf86083cbb87f397a83d4  entry.png
```

The image is exactly 1024×1024 pixels and 648,934 bytes, under the 1 MiB limit. It is a palette PNG: the generated artwork was resized to 1024×1024 and quantized to 256 colours so it fits the size cap, with all headlines re-checked legible after the conversion.
