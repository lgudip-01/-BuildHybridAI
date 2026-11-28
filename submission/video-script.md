# Demo video: script and shot list

**Rules:** 3:00 or less (only the first 3 minutes are judged), public on YouTube, in English, and it must show the app running on every platform we select on Devpost.

**Target:** 2:45, with one narrator recording the voice-over separately and screen captures cut to it.

**Before recording:**
- Chrome with Gemini Nano downloaded, so the status pill says the on-device model is ready.
- Redeploy Hosting from main first, so the hosted app matches the repo.
- Use the built-in sample contracts only. They're fictional, so no real names appear on screen.
- Zoom the browser to 125% so text reads on a phone screen.
- Record at 1080p with notifications off.

---

## 0:00–0:15 The problem
**On screen:** a lease in the contract box, with the real names, the rent, and the bank account highlighted.

**Voice:** "Before you sign a lease or an NDA, you want someone to check it. But pasting it into a chatbot sends every name, salary and bank number in it to a server. Clause Guard checks the contract without the cloud ever seeing who's in it."

## 0:15–0:35 How it splits the work
**On screen:** the "How it works" section of the app. Highlight the "on your device" step, then the "in the cloud" step.

**Voice:** "It uses Firebase AI Logic hybrid inference. Gemini Nano, running in Chrome, finds the private details. Only masked text goes to Gemini in the cloud for the legal reasoning, and the real details come back on your device."

## 0:35–1:10 Mask on the device
**On screen:**
1. Load the lease sample and click **Mask contract**.
2. Show the per-clause progress: "Reading clause 3 of 10 on this device."
3. Show the masked preview, with `[PARTY_A]`, `[AMOUNT_1]` and `[ADDRESS_1]` highlighted.
4. Scroll so the same tenant has the same placeholder in two different clauses.

**Voice:** "Gemini Nano reads each clause on this laptop, with inference mode only-on-device, so the raw contract can't fall back to the cloud. Pattern rules catch emails, amounts, dates and account numbers. Every value gets a placeholder, and the same person keeps the same one everywhere."

## 1:10–1:25 Review before sending
**On screen:** the Privacy ledger listing what was masked. Mask one extra word by hand, then click **Approve & analyze**.

**Voice:** "Before anything leaves, a leak check scans the text again, and you see exactly what will be sent. You can mask anything else yourself. Nothing goes out until you approve."

## 1:25–1:55 Cloud analysis, names restored
**On screen:**
1. Result cards appear with the risk levels.
2. Open the security deposit clause: explanation, suggested rewrite, questions.
3. Zoom in on the real names in the card and the "Analyzed in cloud" badge.

**Voice:** "Gemini in the cloud returns a risk level, a plain-English explanation, a safer rewrite and questions to ask, as structured JSON we validate. The real names are put back here, on the device, from an encrypted local vault. App Check protects every call, and Remote Config holds the prompts."

## 1:55–2:15 Chat
**On screen:**
1. Type "Can Wei Zhang end the lease early?"
2. Show the masked preview "Can [NAME_1] end the lease early?" and approve it.
3. Show the answer with the real name back.

**Voice:** "You can ask questions too. Each one is masked on the device and shown to you first. The answer comes back with the names restored."

## 2:15–2:35 Phone (only if the mobile apps are merged into main)
**On screen:** the same flow on a phone: the sample masked on the device, then cloud results. Show the status pill naming the on-device model.

**Voice:** "The same app runs on Android with Gemini Nano and on iPhone with Apple's on-device model, through the Firebase AI Logic SDKs for each platform."

*If the phone apps aren't on main, cut this scene and give the time to the import scene below.*

## 2:35–2:50 Import and offline
**On screen:**
1. Import a PDF of the NDA; the clauses appear.
2. Turn on airplane mode, or set DevTools to Offline, and run the analysis. Show the cards labeled "On-device preliminary scan".

**Voice:** "Import a PDF or Word file, read right in the browser. With no connection, analysis falls back to the on-device model, and nothing is sent anywhere."

## 2:50–3:00 Close
**On screen:** the logo, the hosted link and the repo link.

**Voice:** "Clause Guard: private contract review with hybrid AI. Try it at clause-guard-hackathon.web.app."

---

## Checks before uploading
- The video runs under 3:00.
- English captions are on.
- The YouTube video is set to Public, not Unlisted.
- No real personal data appears anywhere, including the browser tabs, bookmarks bar, and notifications.
- Everything shown works on main as of the final commit.
