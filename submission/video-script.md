# Demo video: script and shot list

**Cut:** [`ClauseGuard-demo.mp4`](ClauseGuard-demo.mp4), 2:54, 1080p, with English subtitles in [`ClauseGuard-demo.en.srt`](ClauseGuard-demo.en.srt).

**Rules:** 3:00 or less (only the first 3 minutes are judged), public on YouTube, in English or with English subtitles, and it must show the app running on every platform we select on Devpost. The iPhone scene (2:13) is a real recording of the app masking on an iPhone, so select iOS. There is no recording of the Android app, so don't select Android.

**How it was made:** every web shot is a real screen recording of clause-guard-hackathon.web.app in Chrome, and the iPhone shot is Dhruv's screen recording on his iPhone 16 Pro Max, with real Gemini Nano masking on the device and real Gemini analysis in the cloud. Waiting is sped up, and each sped-up stretch is labeled on screen. The narration is a synthetic voice (Microsoft Brian, read one scene at a time so the intonation carries across sentences) with a quiet music bed; a team member can re-record it over the same cut. The two "generated" contracts are fictional and were written for the video; they are not in `samples/`.

## Shots

| Time | Scene | On screen | Judging criterion |
|---|---|---|---|
| 0:00 | The problem | A lease whose names, dates, rent and phone are highlighted as they go to "someone else's server" | Potential impact |
| 0:12 | The app | The hosted landing page | Quality of the idea |
| 0:21 | How it works | Diagram: Gemini Nano on the device (`ONLY_ON_DEVICE`), masked text to Gemini in the cloud, names restored from the AES-GCM vault; App Check and Remote Config | Technological implementation |
| 0:39 | Mask on the device | The lease sample masked clause by clause, then the preview with `[PARTY_A]`, `[ADDRESS_1]`, `[AMOUNT_1]` (6× during masking) | Technological implementation |
| 0:55 | Review and approve | The privacy ledger, masking "Oregon" by hand, inspecting `[PARTY_B]` on the device, Approve & analyze (2×) | Design |
| 1:05 | Cloud results | 10 of 10 clauses "Analyzed in cloud", real names restored on the device | Technological implementation |
| 1:24 | Chat | A question masked before sending; the answer says the lease doesn't cover leaving early | Design |
| 1:38 | New contracts | A generated courier agreement imported as a PDF: rate changes, deactivation without notice and a 24-month non-compete flagged high risk. A generated UK room rental with accented names and an IBAN, masked | Potential impact |
| 2:00 | Web, Android and iOS | Diagram: Gemini Nano in Chrome and on Android through Firebase AI Logic, Apple Foundation Models on iPhone through Apple's framework; camera scan read on the phone; vault key in Keystore and Keychain; the 4-of-4 emulator and simulator runs | Technological implementation |
| 2:13 | On a real iPhone | Dhruv's screen recording on an iPhone 16 Pro Max (development build): Apple Intelligence ready, the Acme sample masked clause by clause (4×), "Masked on device in 9676 ms", the masked preview and the privacy ledger (2×) | Technological implementation |
| 2:25 | Measured | 70/70 planted values masked, 35/35 checked terms kept, 59/60 clause types (real Nano); 60/60 cloud reviews passed validation; 797 tests | Technological implementation |
| 2:44 | Close | Hosted link, repo link, Web · Android · iOS, the Firebase stack | Quality of the idea |

## Narration

1. You've probably pasted a lease or an offer letter into a chatbot, just to make sense of it. The catch? Every name, salary and bank number in there went along with it.
2. Clause Guard fixes that. It hides the private details it finds right on your device, before the cloud sees anything.
3. Here's how. Firebase AI Logic lets us split the work. Gemini Nano runs right here in Chrome and finds the private details. Only the masked text goes up to Gemini in the cloud, for the legal reasoning. Then the real names come back, on your device.
4. Let's try a lease. Masking happens entirely on the device, one clause at a time, with Nano and pattern rules double-checking each other. Every person, amount and account it finds gets a placeholder, and the same tenant keeps the same one everywhere.
5. Nothing leaves until you say so. You see exactly what was hidden, you can mask anything else yourself, and then you approve.
6. In the cloud, Gemini gives each clause a risk level, a plain-English explanation and questions to ask, as structured JSON that we validate. The names are put back from an encrypted vault, right here on the device. App Check protects every cloud call, and Remote Config holds the prompts.
7. Got a follow-up? Just ask. Your question is masked first, and you see it before it's sent. This lease doesn't cover leaving early, so the answer says that, instead of guessing.
8. And it works on contracts it's never seen. We generated this courier agreement for the video, and imported it as a PDF. Clause Guard flags the rate changes, deactivation without notice, and the two-year non-compete as high risk. A room rental with accented names and an IBAN? Masked just as cleanly.
9. And it's not just Chrome. On Android, Gemini Nano does the masking. On iPhone, Apple's on-device model does. Both phones can scan a paper contract with the camera, too.
10. Here it is on a real iPhone. Apple's model reads each clause on the phone, and every name, amount and account it finds becomes a placeholder before anything is sent.
11. We didn't just eyeball it. With real Gemini Nano on six sample contracts, all seventy private values we planted were masked, and all thirty-five legal terms we checked stayed readable. In the cloud, all sixty clause reviews passed validation, and nearly eight hundred tests guard the engine.
12. Clause Guard. Read the fine print, and keep it private. Try it at clause-guard-hackathon.web.app.

## Before uploading
- Upload to YouTube as **Public**, not Unlisted, and add `ClauseGuard-demo.en.srt` as English subtitles.
- Check that everything shown still works on main as of the final commit and the final Hosting deploy.
- Select Web/Chrome and iOS on Devpost. Add Android only if an Android recording is cut in; this cut is 2:54, so it has to stay under 3:00.
