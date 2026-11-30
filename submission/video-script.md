# Demo video: script and shot list

**Draft cut:** [`ClauseGuard-demo.mp4`](ClauseGuard-demo.mp4), 2:08, 1080p, with English subtitles in [`ClauseGuard-demo.en.srt`](ClauseGuard-demo.en.srt).

**Rules:** 3:00 or less (only the first 3 minutes are judged), public on YouTube, in English or with English subtitles, and it must show the app running on every platform we select on Devpost. This cut shows the web app only, so select Web/Chrome unless phone footage is added.

**How it was made:** every app shot is a real screen recording of clause-guard-hackathon.web.app in Chrome, with real Gemini Nano masking on the device and real Gemini analysis in the cloud. Waiting is sped up, and each sped-up stretch is labeled on screen. The narration is a synthetic voice (Microsoft Brian) with a quiet music bed; a team member can re-record it over the same cut. The two "generated" contracts are fictional and were written for the video; they are not in `samples/`.

## Shots

| Time | Scene | On screen | Judging criterion |
|---|---|---|---|
| 0:00 | The problem | A lease whose names, dates, rent and phone are highlighted as they go to "someone else's server" | Potential impact |
| 0:10 | The app | The hosted landing page | Quality of the idea |
| 0:16 | How it works | Diagram: Gemini Nano on the device (`ONLY_ON_DEVICE`), placeholders to Gemini in the cloud, names restored from the AES-GCM vault; App Check and Remote Config | Technological implementation |
| 0:31 | Mask on the device | The lease sample masked clause by clause, then the preview with `[PARTY_A]`, `[ADDRESS_1]`, `[AMOUNT_1]` (6× during masking) | Technological implementation |
| 0:46 | Review and approve | The privacy ledger, masking "Oregon" by hand, inspecting `[PARTY_B]` on the device, Approve & analyze (2×) | Design |
| 0:56 | Cloud results | 10 of 10 clauses "Analyzed in cloud", real names restored on the device | Technological implementation |
| 1:12 | Chat | A question masked before sending; the answer says the lease doesn't cover leaving early | Design |
| 1:25 | New contracts | A generated courier agreement imported as a PDF: rate changes, deactivation without notice and a 24-month non-compete flagged high risk. A generated UK room rental with accented names and an IBAN, masked | Potential impact |
| 1:44 | Measured | 70/70 values masked, 35/35 terms kept, 59/60 clause types (real Nano); 60/60 cloud reviews valid; 586 tests | Technological implementation |
| 1:59 | Close | Hosted link, repo link, the Firebase stack | Quality of the idea |

## Narration

1. You've probably pasted a lease or an offer letter into a chatbot, just to make sense of it. The catch? Every name, salary and bank number in there went along with it.
2. Clause Guard fixes that. It reviews your contract, without the cloud ever learning who's in it.
3. Here's how. Firebase AI Logic lets us split the work. Gemini Nano runs right here in Chrome, and finds the private details. Only placeholders go up to Gemini in the cloud, for the legal reasoning. And the real names come back, on your device.
4. Let's try a lease. Masking happens entirely on the device, one clause at a time, with Nano and pattern rules double-checking each other. Every person, amount and account gets a placeholder, and the same tenant keeps the same one everywhere.
5. Nothing leaves until you say so. You see exactly what was hidden, you can mask anything else yourself, and then you approve.
6. In the cloud, Gemini gives each clause a risk level, a plain-English explanation and questions to ask, as structured JSON that we validate. The names are put back from an encrypted vault, right here on the device. App Check protects every call, and Remote Config holds the prompts.
7. Got a follow-up? Just ask. Your question is masked first, and you see it before it's sent. This lease doesn't cover leaving early, so the answer says that, instead of guessing.
8. And it works on contracts it's never seen. We generated this courier agreement for the video, and imported it as a PDF. Clause Guard flags the rate changes, deactivation without notice, and the two-year non-compete as high risk. A room rental with accented names and an IBAN? Masked just as cleanly.
9. We didn't just eyeball it. With real Gemini Nano on six sample contracts, every private value was masked, and every legal term was kept. In the cloud, all sixty clauses came back valid, and 586 tests guard the engine.
10. Clause Guard. Read the fine print, and keep it private. Try it at clause-guard-hackathon.web.app.

## Before uploading
- Upload to YouTube as **Public**, not Unlisted, and add `ClauseGuard-demo.en.srt` as English subtitles.
- Check that everything shown still works on main as of the final commit and the final Hosting deploy.
- If phone footage is added, keep the total under 3:00 and select those platforms on Devpost.
