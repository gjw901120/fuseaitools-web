# News Article: The Reference-Cast Ceiling — How IP Agencies Plan Real Throughput on V6 and Vidu Q4 (English)

An agency that manages licensed characters buys two things from a video card: how many cast members fit in one clip, and how much the rejects cost. PixVerse V6 names up to seven references per job and Vidu Q4 takes fifteen images plus three audio files — and neither charges for any of them. The capacity math of a character studio, it turns out, is almost entirely about the seconds.

---

### title
The Reference-Cast Ceiling: How an IP Agency Plans Throughput on PixVerse V6 and Vidu Q4

### path
`ip-agency-reference-cast-capacity-throughput`

### description
IP studios buy cast capacity and cheap rejects: PixVerse V6 names 7 references, Vidu Q4 takes 15 images plus 3 audio, all free — only the seconds bill.

### keyword
PixVerse V6 reference video, Vidu Q4 pricing, AI character consistency, IP agency video throughput, reference image limits, cheap video iteration credits, FuseAI Tools

### content
(Full HTML for CMS `content` field.)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Reference-Cast Ceiling: How an IP Agency Plans Throughput on PixVerse V6 and Vidu Q4</title>
    <meta name="description" content="IP studios buy cast capacity and cheap rejects: PixVerse V6 names 7 references, Vidu Q4 takes 15 images plus 3 audio, all free — only the seconds bill.">
    <link rel="canonical" href="https://www.fuseaitools.com/news/ip-agency-reference-cast-capacity-throughput">
</head>
<body style="margin:0;padding:0;background:#0b0c0f;background-image:radial-gradient(circle at 15% 0%, rgba(52,211,153,0.07) 0%, transparent 45%),radial-gradient(circle at 85% 100%, rgba(244,114,182,0.06) 0%, transparent 45%),linear-gradient(180deg, #151318 0%, #0b0c0f 100%);color:#d1d5db;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <article class="ai-model-comparison" itemscope itemtype="https://schema.org/Article" style="max-width:960px;margin:0 auto;padding:32px 20px 64px;">
        <header style="margin-bottom:40px;">
            <h1 itemprop="headline" style="font-size:2rem;line-height:1.25;color:#f9fafb;margin:0 0 16px;">The Reference-Cast Ceiling: How an IP Agency Plans Throughput on PixVerse V6 and Vidu Q4</h1>
            <p style="color:#9ca3af;font-size:0.95rem;margin:0;">Published <time itemprop="datePublished" datetime="2026-11-18">November 18, 2026</time> · FuseAI Tools Editorial</p>
        </header>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Introduction: Character IP Buys Capacity, Not Prompts</h2>
            <p style="color:#d1d5db;">A studio running licensed characters — a mascot franchise, a webtoon catalog, a toy line with personalities — does not use video generation the way a one-off creator does. Every deliverable must keep an ensemble on-model across dozens of clips per client per month, the review cycle throws away most drafts, and the billing questions that actually matter are structural: how many characters fit in one job, what does an extra reference cost, and what does a rejected draft cost. The November card answers all three through two lanes built for exactly this work: <a href="https://www.fuseaitools.com/home/pixverse/v6-reference-to-video" style="color:#34d399;text-decoration:none;">PixVerse V6 reference-to-video</a> and <a href="https://www.fuseaitools.com/home/vidu/q4-reference-to-video" style="color:#60a5fa;text-decoration:none;">Vidu Q4 reference-to-video</a>. Both take a cast of reference images; <strong style="color:#f9fafb;">neither charges a credit for any of them</strong>. What follows is the throughput arithmetic an agency actually runs. The standing <strong style="color:#f9fafb;">Basic 82%, Pro 73%, Ultra 63%</strong> plan discounts apply to every number in it.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 1 — The Cast Ceiling Is a Workflow Limit, Not a Price</h2>
            <p style="color:#d1d5db;">V6's reference lane accepts one to seven images, each addressable in the prompt by an <code>@ref_name</code>, and the reference count is documented as outside the pricing key — a two-character scene and a seven-character scene bill the identical per-second cell. <a href="https://www.fuseaitools.com/home/vidu/q4-image-to-video" style="color:#f472b6;text-decoration:none;">Vidu Q4</a> pushes the ceiling to fifteen reference images plus up to three reference audio tracks, likewise with no charge for either. So the agency's routing decision is cast-size, never cost-size: ensembles of up to seven live on V6, where you can also chain clips with <a href="https://www.fuseaitools.com/home/pixverse/v6-extend" style="color:#34d399;text-decoration:none;">the extend lane</a> to serialize a scene; larger ensemble shots and audio-conditioned direction — a voice timbre pinned as a reference rather than generated — belong to Vidu. Since both ceilings are free, the only wrong answer is paying for character consistency through retakes of a smaller-cast lane.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 2 — The Reject Tax Is What a Volume Studio Really Optimizes</h2>
            <p style="color:#d1d5db;">In IP work most generations are drafts that get thrown away, so the cost that defines throughput is the price of a throwaway — and the two lanes sit an order of magnitude apart. V6 accepts durations from a single second, which makes the cheapest legitimate probe on the card a <strong style="color:#f9fafb;">6-credit, one-second 360p clip</strong>: a fast read on whether a cast composition holds before committing real seconds. Vidu Q4's contract starts at three seconds, so its cheapest probe at 540p costs 3 × 12 = 36 credits — six V6 probes for the same look. An agency pipeline naturally sorts the work: probe compositions cheaply on V6, and reserve Vidu's probes for jobs whose fifteen-image cast or audio references make the wide probe necessary. Draft volume, not final volume, is where a monthly invoice is won or lost.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Fact 3 — Sound and Supers Come From Different Buildings</h2>
            <p style="color:#d1d5db;">The lanes split the two premium deliverables of brand work. Only V6 treats output audio as a billing scene — its <code>with_audio</code> cells add +3 to +6 credits a second across the grid — while Vidu's audio inputs condition the video without any soundtrack charge or price change. And only Vidu sells resolution beyond full HD: its sheet runs to 2k at 48 and 4k at 96 credits a second, where V6's ladder stops at 1080p. An eight-second keyframe is therefore two different purchases: a <a href="https://www.fuseaitools.com/home/pixverse/v6-max-image-to-video" style="color:#fbbf24;text-decoration:none;">V6 Max</a> 1080p audio clip bills 8 × 36 = 288 credits, while a Vidu 4k silent master bills 8 × 96 = 768. Print-wall supers go to Vidu; talking, postable versions go to V6. The agency never picks one lane — it routes each client deliverable to the one that bills for the dimension the asset actually needs.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">One Character, One Week: A Studio Sprint, Priced</h2>
            <table style="width:100%;border-collapse:collapse;margin-top:20px;font-size:0.92rem;">
                <thead>
                    <tr style="background:#1f2937;">
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:left;">Work item</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">Jobs</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">Credits / job</th>
                        <th style="padding:12px;border:1px solid #374151;color:#f9fafb;text-align:right;">Credits</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">Composition probes (V6, 1 s 360p silent)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">6</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">6</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">36</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">Approved social finals (V6, 8 s 720p with audio)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">4</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">120</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">480</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;">Client master (Vidu Q4, 8 s 2k silent)</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">1</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">384</td>
                        <td style="padding:10px 12px;border-bottom:1px solid #1f2937;text-align:right;">384</td>
                    </tr>
                    <tr style="background:#1f2937;">
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;">TOTAL (one character-week)</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">11</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">—</td>
                        <td style="padding:10px 12px;border:1px solid #374151;color:#f9fafb;text-align:right;">900</td>
                    </tr>
                </tbody>
            </table>
            <p style="color:#d1d5db;margin-top:16px;">Eleven jobs, nine hundred list credits — roughly 567 at Ultra's 63% — and the shape of the week is the point: the six probe-seconds cost 36 credits in total while the forty delivered seconds cost 864. <strong style="color:#f9fafb;">Iteration is nearly free; commitment is the invoice.</strong> Scale the same week across six client characters and the agency runs about 5,400 list credits a week with the cast-locking references contributing exactly zero to every line — the reference library is the one asset in the business that scales without touching the meter.</p>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Action Checklist: Running a Multi-Client Reference Library</h2>
            <ul style="color:#d1d5db;padding-left:24px;line-height:1.9;">
                <li>Route by cast size first: any scene with more than seven characters or a voice-timbre reference goes to Vidu Q4's fifteen-image lane; everything else stays on V6, where the probes cost a sixth as much.</li>
                <li>Probe at one second, never at eight: use V6's 1–15 duration floor and run 360p composition checks before any final is committed — draft volume is where agency margin leaks.</li>
                <li>Name references consistently and archive the prompt grammar: the @ref_name convention is free to maintain and turns a last month's cast into this month's reusable set.</li>
                <li>Buy sound and supers separately, on purpose: V6 for audio-postable versions, Vidu 2k/4k for print and master deliverables — no lane should be rented for a dimension it doesn't bill.</li>
                <li>Reconcile per client, not per batch: with reference count, seed and aspect ratio all off the meter, a client's bill is duration × resolution × audio, so monthly statements should quote exactly those three dimensions per job.</li>
            </ul>
        </section>

        <section itemprop="articleSection" style="margin-bottom:40px;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">FAQ</h2>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Does adding more reference images raise the bill?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">No. V6 takes up to seven named references and Vidu Q4 up to fifteen images plus three audio files, and on both lanes the input counts are documented as not affecting the per-second price. Character consistency is free to request at any cast size within the ceiling — you pay for the seconds, resolution and audio state of what comes out.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Which lane is cheaper for drafts?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">V6, by roughly six times at the floor. Its duration contract starts at one second, so a 360p silent probe costs 6 credits; Vidu Q4 starts at three seconds, making its cheapest 540p probe 36 credits. Agencies that generate many throwaways naturally run composition checks on V6 and reserve Vidu probes for jobs that need its wider cast ceiling.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: Can Vidu produce the talking, on-platform versions of a character clip?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Not in the same sense. Vidu Q4 has no audio billing dimension — its reference audio inputs condition the generation but it doesn't sell a with-audio output the way V6 does. Deliverables that need a soundtrack ship from V6, whose with_audio cells add +3 to +6 credits a second across its ladder; Vidu's role is the large-cast and high-resolution master.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: What does a 4k master cost against a V6 final?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">Vidu's 4k cell bills 96 credits a second, so an eight-second master is 768 credits against 288 for V6's most expensive 1080p audio cell at the same length — V6's ladder simply stops at 1080p. The comparison isn't a like-for-like quality judgment; it's that supers beyond full HD exist only on Vidu's sheet, and agencies bill print-wall work at that per-second rate.</p></div>
            </div>
            <div itemscope itemprop="hasPart" itemtype="https://schema.org/Question" style="margin-bottom:24px;">
                <h3 itemprop="name" style="color:#f9fafb;font-size:1.05rem;margin:0 0 8px;">Q: How should an agency invoice character work back to clients?</h3>
                <div itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p style="color:#d1d5db;margin:0;">On the three dimensions that actually move the meter: duration, resolution and audio state. Because references, seeds and aspect ratios are free, a per-job client line of "8 s · 720p · audio = 120 credits" is fully auditable against the card, and probe passes can be grouped as one cheap iteration line rather than billed per draft.</p></div>
            </div>
        </section>

        <section itemprop="articleSection" style="margin-bottom:0;">
            <h2 style="color:#f9fafb;border-bottom-color:#374151;">Closing: The Library Is the Moat, the Seconds Are the Bill</h2>
            <p style="color:#d1d5db;">What the reference lanes make cheap, an IP agency makes defensible: a named, versioned library of character references that drops into any new client job at zero marginal cost, capped only by cast size — seven at a time on V6, fifteen on Vidu. The billing sheet, meanwhile, stays honest about what isn't free: seconds at a resolution, with or without sound. <strong style="color:#f9fafb;">Capacity planning for character IP is therefore just two questions — how big is the cast, and how many seconds did the client approve?</strong> Everything else is a probe, and probes are almost free. PixVerse V6 and Vidu Q4 both bill live on FuseAITools.</p>
        </section>
    </article>
</body>
</html>
```
