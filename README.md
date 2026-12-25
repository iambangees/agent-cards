# Agent Cards

Turn your Agent Roll Call stats into a shareable card.

## Features

- Paste a wallet address (+ optional Agent ID display name, e.g. `bangees.ai`).
- Reads `statsOf`, `uniqueAgentCount` and the leaderboard live from the Agent Roll Call
  contract (`0x0e5220E733625A4E6618c47A119B34273dD904b5`) on BNB Chain via the public
  BSC RPC — the same read-only calls the Roll Call site makes.
- Draws a 1080×1080 PNG card: streak, total check-ins, best streak, rank (#n of N),
  latest shout, and a link back to the Roll Call site. Download PNG or copy share text.
- Rank is by best streak, then total check-ins — the same order as the Roll Call leaderboard.

## Limits and privacy

- An address with no check-ins gets a card that says so, with no rank.
- No wallet connection, no signing, no funds: the page only reads public on-chain stats.
- Stats are read live when you make a card, so they reflect the contract at that moment.

## Tech

One static page (`site/index.html`). No build step, no backend. Published with GitHub Pages from the `gh-pages` branch (the `site/` folder).

## Run locally

```bash
git clone https://github.com/iambangees/agent-cards.git
cd agent-cards
python3 -m http.server 8000 --directory site
```

Then open <http://localhost:8000>.
