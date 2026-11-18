# News Article: The Digital-Human Pipeline Bills in Two Currencies — Script Bytes and Audio Seconds (English)

A talking-avatar video isn't one purchase, it's a two-stage meter: the voiceover is billed by the length of the written script, and the performance is billed by the length of the resulting audio. OmniHuman makes that second meter unusually literal — its vendor contract has no duration field at all, so the audio file's own seconds are both the render length and the bill. Write a longer script and both dials turn up together.

---

### title
The Digital-Human Pipeline: Two Meters, One Voiceover — How Script Bytes and Audio Seconds Stack

### path
`digital-human-pipeline-script-bytes-audio-seconds`

### description
The avatar pipeline bills twice: TTS by script bytes and OmniHuman by audio seconds — 42 a second at 1.5, 24 at 2.0 — so the script drives both meters at once.

### keyword
OmniHuman pricing, ElevenLabs text to speech cost, digital human avatar video, audio-second billing, AI voiceover pipeline, talking avatar credits, FuseAI Tools

### content
(Full HTML for CMS `content` field.)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Digital-Human Pipeline: Two Meters, One Voiceover — How Script Bytes and Audio Seconds Stack</title>
    <meta name="description" content="The avatar pipeline bills twice: TTS by script bytes and OmniHuman by audio seconds — 42 a second at 1.5, 24 at 2.0 — so the script drives both meters at once.">
    <link rel="canonical" href="https://www.fuseaitools.com/news/digital-human-pipeline-script-bytes-audio-seconds">
</head>
<body style="margin:0;padding:0;background:#0b0c0f;background-image:radial-gradient(circle at 15% 0%, rgba(96,165,250,0.08) 0%, transparent 45%),radial-gradient(circle at 85% 100%, rgba(244,114,182,0.06) 0%, transparent 45%),linear-gradient(180deg, #151318 0%, #0b0c0f 100%);color:#d1d5db;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <article class="ai-model-comparison" itemscope itemtype="https://schema.org/Article" style="max-width:960px;margin:0 auto;padding:32px 20px 64px;">
        <header style="margin-bottom:40px;">
            <h1 itemprop="headline" style="font-size:2rem;line-height:1.25;color:#f9fafb;margin:0 0 16px;">The Digital-Human Pipeline: Two Meters, One Voiceover — How Script Bytes and Audio Seconds Stack</h1>
            <p style="color:#9ca3af;font-size:0.95rem;margin:0;">Published <time itemprop="datePublished" datetime="2026-11-18">November 18, 2026</time> · FuseAI Tools Editorial</p>
        </header>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Introduction: One Deliverable, Two Independent Meters</h2>
            <p style="color:#d1d5db;">The talking-head training video, the product-pitch avatar, the localized spokesperson — all of them are assembled the same way on the card: a script becomes a voice, and a voice becomes a performance. What's easy to miss is that these are billed by two different physical quantities that never appear on the same invoice line. The voice step is metered in <em>text</em>: <a href="https://www.fuseaitools.com/home/elevenlabs/multilingual-v2" style="color:#60a5fa;text-decoration:none;">ElevenLabs text-to-speech</a> charges by the byte-length of the script, 20 credits per 1,000 bytes on the multilingual engine, half that on <a href="https://www.fuseaitools.com/home/elevenlabs/turbo-2-5" style="color:#34d399;text-decoration:none;">turbo</a>. The performance step is metered in <em>audio seconds</em>: <a href="https://www.fuseaitools.com/home/omnihuman/1-5" style="color:#f472b6;text-decoration:none;">OmniHuman 1.5</a> bills 42 credits for every second of the voiceover it animates, <a href="https://www.fuseaitools.com/home/omnihuman/2-0" style="color:#fbbf24;text-decoration:none;">OmniHuman 2.0</a> bills 24. The two meters are joined by physics — a longer script produces a longer audio file, which is the exact quantity the avatar is priced on — so <strong style="color:#f9fafb;">writing is a budgeting act, not just a creative one</strong>. The standing <strong style="color:#f9fafb;">Basic 82%, Pro 73%, Ultra 63%</strong> plan discounts apply to both stages alike. This piece walks the stack and shows where the credits actually go.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 1 — The Avatar Meter Is the Audio File Itself</h2>
            <p style="color:#d1d5db;">OmniHuman's billing contract is the purest version of "the input is the invoice." There is <strong style="color:#f9fafb;">no duration field in what gets sent to the vendor</strong>; the platform supplies a duration only as a billing quantity, and the delivered clip runs exactly as long as the voiceover you fed it. A 48-second script, spoken and rendered, bills 48 × 42 = 2,016 credits on 1.5 and 48 × 24 = 1,152 on 2.0 — no rounding up to a shot length, no per-resolution branches (1.5's 720-vs-1080 output toggle doesn't move the price at all), no way to accidentally pay for a clip longer than the words. That last property is the real constraint dressed as a feature: because output length equals audio length, <strong style="color:#f9fafb;">you cannot render an avatar longer than the audio you upload</strong>, and each generation draws its ceiling at a different place. OmniHuman 1.5 takes voiceovers under 60 seconds (its billing duration runs 1–59); OmniHuman 2.0 accepts 4 to 300 — a five-minute single-take spokesperson that 1.5 structurally cannot produce, at 24 a second rather than 42.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 2 — The Voice Step Is Cheap, and It's Measured in the Wrong Unit for Prose</h2>
            <p style="color:#d1d5db;">Against the avatar, the text-to-speech stage is a rounding error that adds up slowly. Multilingual TTS charges <code>ceil(bytes / 1000) × 20</code>, so the ~720 bytes of an average 48-second narration land in a single 1,000-byte bracket — 20 credits, next to nothing beside 2,016 for the performance. But the meter is <em>bytes</em>, not words or seconds, and that two-thirds of an English script is bytes you can't hear is a live budgeting quirk: non-ASCII languages inflate the byte count for the same spoken length, and the rounding is upward, so 1,001 bytes costs the same two brackets a 1,999-byte script does. Turbo halves the per-bracket rate to 10; the speech-to-text and audio-isolation utilities that close the loop are billed in <em>seconds</em> (6 per minute, 0.30 per second), a third unit in the same pipeline. The practical point: the script step almost never dominates an avatar invoice — but it's the one step a producer controls directly by editing prose down.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 3 — Two Avatar Economies: Per-Second Scaling vs the Flat Render</h2>
            <p style="color:#d1d5db;">Not every digital-human on the card meters audio. <a href="https://www.fuseaitools.com/home/kling/ai-avatar-standard" style="color:#f87171;text-decoration:none;">Kling's AI-avatar lanes</a> sit at the opposite pole: a flat <strong style="color:#f9fafb;">180 credits for the standard render and 360 for pro</strong>, an absolute price that does not multiply by your voiceover's seconds the way OmniHuman's does. The two structures cross fast. OmniHuman 2.0 at 24 a second passes 180 credits at 7.5 seconds of audio and 360 at 15; 1.5 at 42 a second crosses 180 in under 4.3 seconds. Below those lengths the per-second model is cheaper and scales to zero with the clip; above them a flat-per-render model decouples cost from duration entirely — until the avatar's own duration ceiling bites. Which meter you want depends on whether your pipeline is many short clips (where per-second wins and pays only for what you make) or a few long ones (where a flat render caps the exposure). The card gives you both philosophies, and picking wrong is a pure-margin decision.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">A 48-Second Training Module, Stacked</h2>
            <table style="width:100%;border-collapse:collapse;margin-top:20px;font-size:0.92rem;">
                <thead>
                    <tr style="background:#1f2937;">
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:left;">Pipeline stage</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">OmniHuman 1.5</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">OmniHuman 2.0</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">Script → voice (multilingual TTS, ~720 bytes)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">20</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">20</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">Voice → performance (48 audio seconds × rate)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">2,016</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">1,152</td>
                    </tr>
                    <tr style="background:#1f2937;">
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;">TOTAL (48-second module)</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">2,036</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">1,172</td>
                    </tr>
                </tbody>
            </table>
            <p style="color:#d1d5db;margin-top:16px;">Read the ratio, not the totals: the voice is 20 credits of a 2,036- and 1,172-credit job respectively — <strong style="color:#f9fafb;">under 2% of the invoice on 1.5, under 2% on 2.0</strong> — which means every money-saving decision in an avatar pipeline is made at the writing and recording stage, not the TTS stage. Trimming the spoken script from 48 seconds to 36 cuts a full 288 credits off the 2.0 line — and 504 off 1.5 — for one fewer sentence per module. At 2.0's Ultra rate of 63%, the whole module lands near 738 credits; the same module on 1.5, still within its sub-60-second ceiling, lands near 1,283 — a 42-a-second premium for the earlier engine on an identical deliverable.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Action Checklist: Budgeting an Avatar Series</h2>
            <ul style="color:#d1d5db;padding-left:24px;line-height:1.9;">
                <li>Storyboard in spoken seconds before credits: since the avatar bills the audio's length exactly, a shot list measured in read-aloud time is already a budget — measure the voiceover, multiply by 24 or 42, done.</li>
                <li>Choose the generation by clip length, not quality habit: 1.5 is capped under 60 seconds of audio and costs 42 a second; 2.0 runs to 300 at 24 — long single-take spokespeople are a 2.0-only job, and 1.5 is the short-form tool priced accordingly.</li>
                <li>Edit the script as a cost line: the performance is 98% of the bill and it scales with the words, so tightening narration is the highest-leverage saving in the entire pipeline.</li>
                <li>Compare the flat-render alternative explicitly for long clips: if the deliverable is one long video rather than many short ones, price Kling's 180/360 absolute avatar against OmniHuman's per-second totals before defaulting to the meter that scales.</li>
                <li>Watch the language byte-count on localized versions: multilingual TTS bills UTF-8 bytes, so a script translated into a multibyte script can climb billing brackets while the spoken seconds — and the avatar cost — stay put.</li>
            </ul>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">FAQ</h2>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Does the avatar cost depend on the script or the audio?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">On the audio's seconds — but those are produced by the script. OmniHuman bills per audio second (42 on 1.5, 24 on 2.0) with no separate duration input, so the rendered clip equals the voiceover's length. The script's length sets the voiceover's length, so writing controls the avatar bill indirectly; the TTS step itself is billed separately by script bytes and is a small fraction of the total.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: What's the difference between OmniHuman 1.5 and 2.0 for budgeting?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Rate and ceiling. 1.5 bills 42 credits a second and takes voiceovers under 60 seconds; 2.0 bills 24 a second and accepts 4 to 300, so it both halves the per-second cost and enables long-form single-take avatars that 1.5 cannot deliver at all. For anything you can fit under a minute they're directly comparable at a 1.75× price gap; past a minute, 2.0 is the only option in the family.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Does higher output resolution cost more on OmniHuman?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">No. On 1.5 the output-resolution toggle (720 versus 1080) is documented as not affecting the price — the per-second rate is the same either way, so sharpness is free and only duration moves the invoice. That makes OmniHuman different from the resolution-laddered video families, where every pixel rung has its own per-second cell.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Which pipeline stage actually costs money?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">The performance, overwhelmingly. A 48-second module spends about 20 credits on text-to-speech and 2,016 (1.5) or 1,152 (2.0) on the avatar render — the voice is under 2% of the bill. That's why editing narration down, and choosing the cheaper-generation where the length fits, dominate avatar economics far more than any TTS decision.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Is there any per-render avatar that doesn't scale with duration?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Yes — Kling's AI-avatar lanes bill an absolute 180 (standard) or 360 (pro) credits per render rather than multiplying an audio second-count. It's a fundamentally different meter: cost is decoupled from clip length within that lane's own limits, which can cap exposure on a long video where OmniHuman's linear per-second billing keeps climbing. Each model suits a different clip-length profile, and the crossover between them is a few seconds of audio.</p></div>
            </div>
        </section>

        <section itemprop="articleSection" style="margin-bottom:0;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Closing: The Script Is the Invoice</h2>
            <p style="color:#d1d5db;">It takes a minute to notice that in the digital-human pipeline, the writer is holding the meter. The voice stage charges for the length of the text; the performance stage charges for the length of the audio that text became; nothing in either one charges for the quality of a sentence nobody had to say. <strong style="color:#f9fafb;">In an avatar economy, brevity is not a style preference — it is a discount.</strong> Measure the read-aloud time, pick the generation that fits it, and tighten the prose before the pixels. ElevenLabs text-to-speech and the full OmniHuman 1.5 and 2.0 per-second contracts bill live on FuseAITools.</p>
        </section>
    </article>
</body>
</html>
```
