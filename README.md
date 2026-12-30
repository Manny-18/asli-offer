# AsliOffer: a 5-second check before you trust a job offer

**Team Akerlof** · E630 Product Management · FORE School of Management · December 2026

Paste any job message (WhatsApp, Telegram, SMS, email or an offer letter) and AsliOffer gives a 0–100 risk score, highlights every warning sign with its reason, and tells you what to do next, including India's 1930 cyber-fraud helpline.

**Live**
- Website: https://manny-18.github.io/asli-offer/
- AsliOffer app: https://manny-18.github.io/asli-offer/app/
- Scam Radar (placement cells): https://manny-18.github.io/asli-offer/radar/
- AI version with the deep check (needs a Claude sign-in): https://claude.ai/artifact/7dQidBfwMwMyXRzdpDGJcz

The team is named after George Akerlof, whose "market for lemons" shows that when buyers can't tell good from bad, fakes drive out the genuine. Freshers' job market works the same way.

## The product: three layers

| Layer | Status | What it does |
| --- | --- | --- |
| Instant check | Built, free | 11 weighted warning signs in English and Hinglish (fees, "like and earn" tasks, OTP or UPI PIN requests, no interview, move to WhatsApp or Telegram, free email domains and more). Runs in the browser; nothing is uploaded or stored. A request for money or an OTP is High risk on its own. |
| AI deep check | Built, beta | Claude reads a screenshot or the text, quotes the risky words and searches the web for the company, website and phone number, with links. Runs only inside Claude, under the user's own account, and always shows the instant score beside its view. |
| Scam Radar | Prototype | A dashboard for placement cells: where job-scam complaints show up, what goes wrong, the trend, the latest reports, and a one-tap WhatsApp alert for the batch. Runs today on our review data; in a pilot it would count students' checks anonymously. |

## Research and validation

**Voice of the customer.** We scraped the newest 4,000 English reviews of Naukri, LinkedIn, Indeed, apna, Internshala and foundit from Google Play India (24,000 reviews, 29 Dec 2026).
- 340 reviews (1.4%) describe a job scam by our strict rule; a hand check of 40 found 85% correct.
- Highest on Internshala, 3.2% of its reviews; foundit 2.3%, LinkedIn 1.0%, apna 0.8%, Naukri 0.7%, Indeed 0.6%.
- Job-scam reviewers give 1.5★ against 4.2★ overall. Half describe fake jobs or recruiters; over a third mention money, a fee or a deposit.

**User test (before/after, 14 people, 29–30 Dec 2026).** Each tester judged four practice messages (two scams, two genuine) alone, then again with AsliOffer.
- Correct verdicts: 59% alone, 61% with AsliOffer, so no real improvement yet (McNemar exact p = 1.0).
- AsliOffer itself scored all four messages correctly (65, 0, 65, 0), yet all 22 wrong answers given with it went against its verdict.
- 9 of the 12 testers who tried a real message of their own said it got it wrong: 4 missed scams, 5 false alarms.
- On their own, testers called genuine messages scams 39% of the time (36% with AsliOffer): the lemons problem in action.
- 14% would be "very disappointed" without it (benchmark 40%): no product–market fit yet. Ease of use 3.8/5; 11 of 14 would pay something, 4 of 14 ₹199 or more a year.
- 12 of 14 testers had received a suspicious job offer; 11 of 14 got theirs by email.

**What we change next:** check where offers arrive (forward-to-check by email and WhatsApp), a "Report a wrong verdict" button, retune the rules on consented real messages, and record the score each tester saw in the next test.

## Repository

```
index.html        project website (GitHub Pages)
app/              AsliOffer MVP, one self-contained HTML file
radar/            Scam Radar, static copy with its data built in (d3 v7 bundled)
notebooks/        Team_Akerlof_VoC_Scraper.ipynb (Colab) and Team_Akerlof_VoC_Analysis.ipynb, with outputs
data/             aslioffer_voc_2026-12-29.zip (reviews, reviewer names removed), scam-radar/ tables,
                  user-test/ anonymous responses (no names or emails) and the analysis summary
analysis/         voc_rules.py (job-scam review rules), analyse_form.py (user-test analysis)
tests/            score.js + cases.json (15 rule tests), score_game.js + game_cases.json (6 game messages)
form/             Apps Script that builds the user-test Google Form
media/            30-second ad, screenshots
```

## Run it yourself

- **App:** open `app/index.html` in any browser. No build, no server.
- **Rule tests:** `node tests/score.js app/index.html` and `node tests/score_game.js app/index.html` (expect 15/15 and 6/6).
- **Scraper:** open `notebooks/Team_Akerlof_VoC_Scraper.ipynb` in Google Colab and choose Runtime → Run all. It uses `google-play-scraper` and saves the CSVs.
- **Analysis:** run `notebooks/Team_Akerlof_VoC_Analysis.ipynb` with the files from `data/aslioffer_voc_2026-12-29.zip` beside it.
- **User-test analysis:** `python3 analysis/analyse_form.py data/user-test/responses_2026-12-30.csv`

## Limits

- The instant check spots known warning signs; a low score is not a guarantee, and AsliOffer never calls a message "safe".
- Reviews show only what happens inside job apps, not the calls and messages that reach students outside them.
- The user test is small (14 people, half of them MBA students) and used practice messages we wrote.
- AsliOffer never names a company as fraudulent.

## Team

Aditya Mishra · Armaan Lakhanpal · Manav Verma · Rishika Soni · Tushar Tuteja

Student project, not affiliated with any job portal or government agency. Built with help from Claude (Anthropic). If you have already paid a scammer, call **1930** or report at **cybercrime.gov.in**.
